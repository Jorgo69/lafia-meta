<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément complet : ce qu'on modifie, ce que le site montre, et l'historique.
 */

declare(strict_types=1);

namespace App\Modules\Content\Resources;

use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Revision;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Entry */
final class EntryResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            ...(new EntryRow($this->resource))->toArray($request),
            'published' => $this->data,
            'revisions' => $this->revisions->map(fn (Revision $one): array => [
                'id' => $one->id,
                'action' => $one->action->value,
                'by' => $one->user->name ?? '',
                'at' => $one->created_at?->toIso8601String() ?? '',
                'data' => $one->data,
            ])->all(),
        ];
    }
}
