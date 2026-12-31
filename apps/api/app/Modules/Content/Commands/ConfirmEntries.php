<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Dire que des informations sont justes, ou qu'elles ne le sont plus.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

final readonly class ConfirmEntries implements Command
{
    /** @param array<string, string> $editions édition vue, par identifiant */
    public function __construct(public array $editions, public bool $confirmed, public string $userId) {}
}
