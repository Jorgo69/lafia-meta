<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Retire du site ou remet. Rien n'est perdu.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\ArchiveEntry;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentChecker;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\EditionGuard;
use App\Modules\Content\Services\EntryUsage;
use App\Modules\Content\Services\RevisionLog;
use App\Shared\Exceptions\RuleBroken;

final readonly class ArchiveEntryHandler
{
    public function __construct(private EditionGuard $guard, private ContentChecker $checker, private ContentSchema $schema, private EntryUsage $usage, private RevisionLog $log, private ContentVersion $version) {}

    /** @throws RuleBroken si l'élément est unique, ou si un autre s'en sert encore */
    public function handle(ArchiveEntry $command): Entry
    {
        $entry = Entry::query()->lockForUpdate()->findOrFail($command->entryId);
        $this->guard->check($entry, $command->edition);
        if ($this->schema->of($entry->type)->single) {
            throw new RuleBroken('Le site ne marche pas sans cet élément.');
        }
        $user = $command->archived ? $this->usage->firstUser($entry) : null;
        if ($user !== null) {
            throw new RuleBroken("Encore utilisé par « {$user} ». Change-le d'abord.");
        }
        if ($command->archived && $entry->type === ContentType::Language && Entry::query()->where('type', $entry->type)->where('archived', false)->orderBy('position')->value('id') === $entry->id) {
            throw new RuleBroken('La première langue est celle des textes d\'origine : elle reste.');
        }
        // Ce dont il dépend a pu être retiré entre-temps
        if (! $command->archived && $entry->data !== null) {
            $this->checker->check($this->schema->of($entry->type), $entry->data, complete: true)->orFail();
        }
        $entry->update(['archived' => $command->archived]);
        $this->log->write($entry, $command->archived ? RevisionAction::Archived : RevisionAction::Unarchived, $command->userId);
        $this->version->advance();

        return $entry;
    }
}
