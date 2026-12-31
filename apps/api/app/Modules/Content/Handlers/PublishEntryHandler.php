<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Publie le brouillon. Une information modifiée perd sa confirmation : personne n'a encore vérifié la nouvelle version.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\PublishEntry;
use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentChecker;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\EditionGuard;
use App\Modules\Content\Services\RevisionLog;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Support\Carbon;

final readonly class PublishEntryHandler
{
    public function __construct(private EditionGuard $guard, private ContentSchema $schema, private ContentChecker $checker, private RevisionLog $log, private ContentVersion $version) {}

    /** @throws RuleBroken s'il manque quelque chose, ou s'il n'y a rien à publier */
    public function handle(PublishEntry $command): Entry
    {
        $entry = Entry::query()->lockForUpdate()->findOrFail($command->entryId);
        $this->guard->check($entry, $command->edition);
        if ($entry->archived) {
            throw new RuleBroken('Cet élément est retiré du site. Remets-le d\'abord.');
        }
        if ($entry->draft === null) {
            throw new RuleBroken('Aucun changement à publier.');
        }
        $data = $this->checker->check($this->schema->of($entry->type), $entry->draft, complete: true)->orFail();
        $entry->update(['data' => $data, 'draft' => null, 'published_at' => Carbon::now(), 'checked_on' => null, 'checked_by' => null]);
        $this->log->write($entry, RevisionAction::Published, $command->userId);
        $this->version->advance();

        return $entry;
    }
}
