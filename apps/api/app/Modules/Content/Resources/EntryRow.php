<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément dans une liste de l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Content\Resources;

use App\Modules\Content\Models\Entry;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Entry */
final class EntryRow extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type->value,
            'slug' => $this->slug,
            'status' => $this->status()->value,
            'checkedOn' => $this->checkedDay(),
            'edition' => $this->edition(),
            'updatedAt' => $this->updated_at?->toIso8601String() ?? '',
            'data' => $this->working(),
        ];
    }
}
