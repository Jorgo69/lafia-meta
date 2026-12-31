<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Où en est la traduction d'un texte. Mêmes mots que WorkStatus dans le design system.
 */

declare(strict_types=1);

namespace App\Modules\Content\Enums;

enum TextStatus: string
{
    case Missing = 'missing';
    case Draft = 'draft';
    case Valid = 'valid';
    /** L'original a changé depuis. */
    case Stale = 'stale';
}
