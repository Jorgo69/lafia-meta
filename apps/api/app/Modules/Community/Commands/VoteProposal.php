<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Un visiteur dit si une traduction proposée est juste.
 */

declare(strict_types=1);

namespace App\Modules\Community\Commands;

use App\Shared\Bus\Command;

final readonly class VoteProposal implements Command
{
    public function __construct(public string $proposalId, public bool $agrees, public string $voter) {}
}
