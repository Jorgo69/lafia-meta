<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Un visiteur signale une erreur sur une page.
 */

declare(strict_types=1);

namespace App\Modules\Community\Commands;

use App\Modules\Community\Enums\CorrectionReason;
use App\Shared\Bus\Command;

final readonly class ReportMistake implements Command
{
    public function __construct(public string $page, public CorrectionReason $reason, public string $text, public string $voter) {}
}
