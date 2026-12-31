<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Textes qu'un visiteur peut traduire ou confirmer.
 */

declare(strict_types=1);

namespace App\Modules\Community\Queries;

use App\Shared\Bus\Query;

final readonly class TextsToHelp implements Query
{
    /** @param int $skip textes déjà passés */
    public function __construct(public string $language, public int $skip) {}
}
