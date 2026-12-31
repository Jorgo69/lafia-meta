<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garder un texte repéré (il devient un brouillon), ou l'ignorer.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Commands;

use App\Shared\Bus\Command;

final readonly class DecideLaw implements Command
{
    public function __construct(public string $alertId, public bool $keep, public string $userId) {}
}
