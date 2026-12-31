<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ce que l'équipe a décidé d'un texte repéré.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Enums;

enum LawAlertStatus: string
{
    case New = 'new';
    case Kept = 'kept';
    case Ignored = 'ignored';
}
