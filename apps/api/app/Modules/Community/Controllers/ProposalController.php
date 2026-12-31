<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Propositions des visiteurs, vues par l'équipe.
 */

declare(strict_types=1);

namespace App\Modules\Community\Controllers;

use App\Modules\Community\Commands\DecideProposal;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Requests\DecideProposalRequest;
use App\Modules\Community\Resources\ProposalResource;
use App\Modules\Community\Services\ProposalAccess;
use App\Shared\Bus\Bus;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

final readonly class ProposalController
{
    private const int SHOWN = 200;

    public function __construct(private Bus $bus, private ProposalAccess $access) {}

    /** Les plus confirmées d'abord : c'est là que le plus de gens attendent. */
    public function index(Request $request): AnonymousResourceCollection
    {
        return ProposalResource::collection(Proposal::query()->whereIn('kind', $this->access->kinds($request->user()))->orderByRaw("case when status in ('new', 'shown') then 0 else 1 end")->orderByDesc('confirmations')->latest()->limit(self::SHOWN)->get());
    }

    public function decide(DecideProposalRequest $request, string $proposal): Response
    {
        $this->bus->run(new DecideProposal($proposal, $request->boolean('accept'), $request->validated('text'), $request->user()));

        return new Response(status: 204);
    }
}
