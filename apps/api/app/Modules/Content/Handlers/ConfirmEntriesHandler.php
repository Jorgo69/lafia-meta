<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Pose ou retire la date de confirmation ; la mention « à confirmer » du site suit.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\ConfirmEntries;
use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\EditionGuard;
use App\Modules\Content\Services\RevisionLog;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Support\Carbon;

final readonly class ConfirmEntriesHandler
{
    public function __construct(private EditionGuard $guard, private ContentSchema $schema, private RevisionLog $log, private ContentVersion $version) {}

    /**
     * @return int nombre d'éléments touchés
     *
     * @throws RuleBroken si l'un d'eux n'est pas publié, attend une publication, ou ne se confirme pas
     */
    public function handle(ConfirmEntries $command): int
    {
        $entries = Entry::query()->whereIn('id', array_keys($command->editions))->lockForUpdate()->get();
        foreach ($entries as $entry) {
            $this->guard->check($entry, $command->editions[$entry->id]);
            if (! $this->schema->of($entry->type)->confirmed || $entry->data === null || $entry->archived) {
                throw new RuleBroken('On ne confirme que ce qui est publié.');
            }
            // Confirmer pendant qu'un changement attend serait trompeur : de quelle version parle-t-on ?
            if ($command->confirmed && $entry->draft !== null) {
                throw new RuleBroken('Publie d\'abord les changements en attente, puis confirme.');
            }
            $entry->update(['checked_on' => $command->confirmed ? Carbon::now()->toDateString() : null, 'checked_by' => $command->confirmed ? $command->userId : null]);
            $this->log->write($entry, $command->confirmed ? RevisionAction::Confirmed : RevisionAction::Unconfirmed, $command->userId);
        }
        $this->version->advance();

        return $entries->count();
    }
}
