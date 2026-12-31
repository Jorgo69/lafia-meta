<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Où en est un élément. Mêmes mots que WorkStatus dans le design system.
 */

declare(strict_types=1);

namespace App\Modules\Content\Enums;

enum EntryStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
    /** Publié, avec des changements en attente. */
    case Changed = 'changed';
    case Archived = 'archived';
}
