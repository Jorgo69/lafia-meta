<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ajoute seulement les textes nouveaux. Rien n'est jamais publié sans une personne.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Handlers;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Laws\Commands\RecordLaws;
use App\Modules\Laws\Models\LawAlert;

final class RecordLawsHandler
{
    /** @return int nombre de textes nouveaux */
    public function handle(RecordLaws $command): int
    {
        // Déjà sur le site, ajoutés à la main : inutile de les proposer encore
        $shown = Entry::query()->where('type', ContentType::Law)->get()->map(fn (Entry $entry): string => (string) ($entry->working()['to'] ?? ''))->all();
        $added = 0;
        foreach ($command->laws as $law) {
            if (in_array($law['url'], $shown, true)) {
                continue;
            }
            $added += LawAlert::query()->firstOrCreate(['reference' => $law['reference']], ['title' => $law['title'], 'url' => $law['url']])->wasRecentlyCreated ? 1 : 0;
        }

        return $added;
    }
}
