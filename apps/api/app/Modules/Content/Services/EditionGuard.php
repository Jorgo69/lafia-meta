<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:57
 * @ Description: Deux personnes sur le même élément : la seconde est prévenue, rien n'est écrasé ni confirmé sans avoir été vu.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Models\Entry;
use App\Shared\Exceptions\RuleBroken;

final class EditionGuard
{
    /**
     * @param  string  $seen  édition affichée à la personne qui agit
     *
     * @throws RuleBroken si l'élément a changé depuis
     */
    public function check(Entry $entry, string $seen): void
    {
        if (! hash_equals($entry->edition(), $seen)) {
            throw new RuleBroken('Quelqu\'un vient de changer cet élément. Copie ton texte, recharge la page, puis reprends.');
        }
    }
}
