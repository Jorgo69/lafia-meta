<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tableau de bord, et description des contenus dont l'admin tire ses menus et ses formulaires.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Controllers;

use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Services\ProposalAccess;
use App\Modules\Content\Queries\Overview;
use App\Modules\Content\Schema\BlockDefinitions;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\OriginalTexts;
use App\Modules\Laws\Enums\LawAlertStatus;
use App\Modules\Laws\Models\LawAlert;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final readonly class OverviewController
{
    public function __construct(private Bus $bus, private ContentSchema $schema, private OriginalTexts $texts, private ProposalAccess $access) {}

    public function show(Request $request): JsonResponse
    {
        return new JsonResponse([...$this->bus->ask(new Overview), 'laws' => LawAlert::query()->where('status', LawAlertStatus::New)->count(), 'proposals' => Proposal::query()->whereIn('kind', $this->access->kinds($request->user()))->whereIn('status', ProposalStatus::open())->count()]);
    }

    public function schema(): JsonResponse
    {
        return new JsonResponse(['types' => $this->schema->all(), 'blocks' => BlockDefinitions::all(), 'texts' => $this->texts->all()]);
    }
}
