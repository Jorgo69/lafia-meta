<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Où en est une proposition.
 */

declare(strict_types=1);

namespace App\Modules\Community\Enums;

enum ProposalStatus: string
{
    case New = 'new';
    /** Montrée sur le site grâce aux confirmations ; l'équipe peut encore décider. */
    case Shown = 'shown';
    case Accepted = 'accepted';
    case Refused = 'refused';

    /** @return list<self> celles sur lesquelles on peut encore donner son avis */
    public static function open(): array
    {
        return [self::New, self::Shown];
    }
}
