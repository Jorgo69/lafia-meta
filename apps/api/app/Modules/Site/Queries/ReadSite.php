<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un contenu du site, dans une langue.
 */

declare(strict_types=1);

namespace App\Modules\Site\Queries;

use App\Shared\Bus\Query;

final readonly class ReadSite implements Query
{
    public function __construct(public string $path, public string $language) {}
}
