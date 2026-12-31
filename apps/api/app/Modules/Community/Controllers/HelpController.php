<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Aide des visiteurs : proposer, confirmer, signaler. Sans compte.
 */

declare(strict_types=1);

namespace App\Modules\Community\Controllers;

use App\Modules\Community\Commands\ProposeTranslation;
use App\Modules\Community\Commands\ReportMistake;
use App\Modules\Community\Commands\VoteProposal;
use App\Modules\Community\Enums\CorrectionReason;
use App\Modules\Community\Queries\TextsToHelp;
use App\Modules\Community\Requests\ProposeTranslationRequest;
use App\Modules\Community\Requests\ReportMistakeRequest;
use App\Modules\Community\Requests\TextsToHelpRequest;
use App\Modules\Community\Requests\VoteProposalRequest;
use App\Modules\Community\Services\VoterId;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final readonly class HelpController
{
    public function __construct(private Bus $bus, private VoterId $voter) {}

    public function texts(TextsToHelpRequest $request): JsonResponse
    {
        return new JsonResponse($this->bus->ask(new TextsToHelp($request->validated('language'), $request->integer('skip'))), headers: ['Cache-Control' => 'no-store']);
    }

    public function propose(ProposeTranslationRequest $request): Response
    {
        $this->bus->run(new ProposeTranslation($request->validated('entryId'), $request->validated('language'), $request->validated('path'), $request->validated('source'), trim($request->validated('text')), $this->voter->of($request->validated('phone'))));

        return new Response(status: 204);
    }

    public function report(ReportMistakeRequest $request): Response
    {
        $this->bus->run(new ReportMistake($request->validated('page'), CorrectionReason::from($request->validated('reason')), trim($request->validated('text') ?? ''), $this->voter->of($request->validated('phone'))));

        return new Response(status: 204);
    }

    public function vote(VoteProposalRequest $request, string $proposal): Response
    {
        $this->bus->run(new VoteProposal($proposal, $request->boolean('agrees'), $this->voter->of($request->validated('phone'))));

        return new Response(status: 204);
    }
}
