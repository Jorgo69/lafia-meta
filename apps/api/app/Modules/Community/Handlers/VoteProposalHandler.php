<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Compte un avis sur une traduction proposée.
 */

declare(strict_types=1);

namespace App\Modules\Community\Handlers;

use App\Modules\Community\Commands\VoteProposal;
use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Services\Ballot;

final readonly class VoteProposalHandler
{
    public function __construct(private Ballot $ballot) {}

    public function handle(VoteProposal $command): null
    {
        // Une correction ne se montre pas aux visiteurs : elle ne se vote pas non plus
        $proposal = Proposal::query()->where('kind', ProposalKind::Translation)->whereIn('status', ProposalStatus::open())->findOrFail($command->proposalId);
        $this->ballot->cast($proposal, $command->voter, $command->agrees);

        return null;
    }
}
