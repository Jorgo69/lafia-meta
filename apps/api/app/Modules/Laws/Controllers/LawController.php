<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Textes repérés par la veille, et décision de l'équipe.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Controllers;

use App\Modules\Content\Resources\EntryRow;
use App\Modules\Laws\Commands\DecideLaw;
use App\Modules\Laws\Models\LawAlert;
use App\Modules\Laws\Requests\DecideLawRequest;
use App\Modules\Laws\Resources\LawAlertResource;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

final readonly class LawController
{
    private const int SHOWN = 100;

    public function __construct(private Bus $bus) {}

    public function index(): AnonymousResourceCollection
    {
        return LawAlertResource::collection(LawAlert::query()->latest()->orderByDesc('reference')->limit(self::SHOWN)->get());
    }

    /** @return JsonResponse le brouillon créé, ou rien si le texte est ignoré */
    public function decide(DecideLawRequest $request, string $alert): JsonResponse
    {
        $entry = $this->bus->run(new DecideLaw($alert, $request->boolean('keep'), $request->user()->id));

        return new JsonResponse(['entry' => $entry === null ? null : new EntryRow($entry)]);
    }
}
