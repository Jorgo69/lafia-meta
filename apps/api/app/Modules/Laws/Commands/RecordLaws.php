<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garder les textes trouvés qu'on ne connaît pas encore.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Commands;

use App\Shared\Bus\Command;

final readonly class RecordLaws implements Command
{
    /** @param list<array{reference: string, title: string, url: string}> $laws */
    public function __construct(public array $laws) {}
}
