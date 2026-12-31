<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Range les éléments dans l'ordre reçu.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\ReorderEntries;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Services\ContentVersion;
use App\Shared\Exceptions\RuleBroken;

final readonly class ReorderEntriesHandler
{
    public function __construct(private ContentVersion $version) {}

    /** @throws RuleBroken si la liste ne correspond plus : quelqu'un a ajouté ou retiré un élément */
    public function handle(ReorderEntries $command): null
    {
        $known = Entry::query()->where('type', $command->type)->pluck('id')->sort()->values()->all();
        $asked = collect($command->entryIds)->sort()->values()->all();
        if ($known !== $asked) {
            throw new RuleBroken('La liste a changé entre-temps. Recharge la page.');
        }
        // La première langue est celle des textes d'origine : une autre à sa place ferait passer du français pour elle
        if ($command->type === ContentType::Language && Entry::query()->where('type', $command->type)->where('archived', false)->orderBy('position')->value('id') !== $command->entryIds[0]) {
            throw new RuleBroken('La première langue est celle des textes d\'origine : elle reste en tête.');
        }
        foreach ($command->entryIds as $position => $id) {
            Entry::query()->whereKey($id)->update(['position' => $position + 1]);
        }
        $this->version->advance();

        return null;
    }
}
