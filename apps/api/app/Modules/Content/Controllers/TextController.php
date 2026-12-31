<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Textes à traduire.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Controllers;

use App\Modules\Content\Commands\SaveTranslation;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;
use App\Modules\Content\Queries\ListTexts;
use App\Modules\Content\Requests\ListTextsRequest;
use App\Modules\Content\Requests\SaveTranslationRequest;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final readonly class TextController
{
    public function __construct(private Bus $bus) {}

    public function index(ListTextsRequest $request): JsonResponse
    {
        return new JsonResponse($this->bus->ask(new ListTexts($request->validated('language'), $request->enum('type', ContentType::class), $request->enum('status', TextStatus::class))));
    }

    public function update(SaveTranslationRequest $request, string $entry): Response
    {
        $this->bus->run(new SaveTranslation($entry, $request->validated('language'), $request->validated('path'), $request->validated('source'), $request->validated('text') ?? '', $request->boolean('validated'), $request->user()->id, $request->boolean('shown')));

        return new Response(status: 204);
    }
}
