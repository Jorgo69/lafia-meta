<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Revient au contenu publié.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\DropDraft;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Services\EditionGuard;
use App\Shared\Exceptions\RuleBroken;

final readonly class DropDraftHandler
{
    public function __construct(private EditionGuard $guard) {}

    /** @throws RuleBroken si rien n'a jamais été publié */
    public function handle(DropDraft $command): Entry
    {
        $entry = Entry::query()->findOrFail($command->entryId);
        $this->guard->check($entry, $command->edition);
        if ($entry->data === null) {
            throw new RuleBroken('Rien n\'est encore publié : supprime plutôt ce brouillon.');
        }
        $entry->update(['draft' => null]);

        return $entry;
    }
}
