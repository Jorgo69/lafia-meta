<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Range une erreur signalée. Le même souci sur la même page, sans autre détail, compte comme une confirmation.
 */

declare(strict_types=1);

namespace App\Modules\Community\Handlers;

use App\Modules\Community\Commands\ReportMistake;
use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Services\Ballot;

final readonly class ReportMistakeHandler
{
    public function __construct(private Ballot $ballot) {}

    public function handle(ReportMistake $command): null
    {
        $proposal = Proposal::query()->firstOrCreate(['kind' => ProposalKind::Correction, 'status' => ProposalStatus::New, 'page' => $command->page, 'reason' => $command->reason, 'text' => $command->text]);
        $this->ballot->cast($proposal, $command->voter, true);

        return null;
    }
}
