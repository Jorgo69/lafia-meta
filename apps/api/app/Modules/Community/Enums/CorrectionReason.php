<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Ce qui ne va pas sur une page.
 */

declare(strict_types=1);

namespace App\Modules\Community\Enums;

enum CorrectionReason: string
{
    case WrongNumber = 'wrongNumber';
    case Closed = 'closed';
    case Mistake = 'mistake';
    case Translation = 'translation';
    case Other = 'other';
}
