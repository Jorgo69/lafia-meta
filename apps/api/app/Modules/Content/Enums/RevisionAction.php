<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ce qui est arrivé à un élément, dans son historique.
 */

declare(strict_types=1);

namespace App\Modules\Content\Enums;

enum RevisionAction: string
{
    case Created = 'created';
    case Published = 'published';
    case Archived = 'archived';
    case Unarchived = 'unarchived';
    case Confirmed = 'confirmed';
    case Unconfirmed = 'unconfirmed';
}
