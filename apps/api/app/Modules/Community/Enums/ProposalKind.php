<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Ce que propose une personne qui visite le site.
 */

declare(strict_types=1);

namespace App\Modules\Community\Enums;

enum ProposalKind: string
{
    case Translation = 'translation';
    case Correction = 'correction';
}
