<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Supprime un brouillon que personne n'a vu. Un élément publié se retire, il ne se supprime pas.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\DeleteEntry;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Services\EditionGuard;
use App\Shared\Exceptions\RuleBroken;

final readonly class DeleteEntryHandler
{
    public function __construct(private EditionGuard $guard) {}

    /** @throws RuleBroken si l'élément a déjà été publié */
    public function handle(DeleteEntry $command): null
    {
        $entry = Entry::query()->findOrFail($command->entryId);
        $this->guard->check($entry, $command->edition);
        if ($entry->data !== null) {
            throw new RuleBroken('Déjà publié : retire-le du site plutôt que de le supprimer.');
        }
        $entry->delete();

        return null;
    }
}
