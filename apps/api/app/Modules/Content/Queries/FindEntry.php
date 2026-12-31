<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément complet, avec son historique.
 */

declare(strict_types=1);

namespace App\Modules\Content\Queries;

use App\Shared\Bus\Query;

final readonly class FindEntry implements Query
{
    public function __construct(public string $entryId) {}
}
