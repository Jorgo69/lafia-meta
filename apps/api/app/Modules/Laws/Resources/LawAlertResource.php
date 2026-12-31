<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un texte repéré, pour l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Resources;

use App\Modules\Laws\Models\LawAlert;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin LawAlert */
final class LawAlertResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'reference' => $this->reference,
            'title' => $this->title,
            'url' => $this->url,
            'status' => $this->status->value,
            'foundAt' => $this->created_at?->toIso8601String() ?? '',
        ];
    }
}
