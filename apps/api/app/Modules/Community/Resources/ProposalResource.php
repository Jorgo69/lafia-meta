<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Une proposition telle que l'équipe la voit.
 */

declare(strict_types=1);

namespace App\Modules\Community\Resources;

use App\Modules\Community\Models\Proposal;
use App\Modules\Content\Models\Entry;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Proposal */
final class ProposalResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'kind' => $this->kind->value,
            'status' => $this->status->value,
            'language' => $this->language ?? '',
            'source' => $this->source ?? '',
            'text' => $this->text,
            'page' => $this->page ?? '',
            'reason' => $this->reason?->value,
            // Contenu à corriger, quand la page en est un
            'entry' => $this->entryOf($this->page ?? ''),
            'confirmations' => $this->confirmations,
            'objections' => $this->objections,
            'createdAt' => $this->created_at?->toIso8601String() ?? '',
        ];
    }

    /** @return array{type: string, id: string}|null fiche dont vient la page */
    private function entryOf(string $page): ?array
    {
        if (preg_match('#^/citoyen/[a-z0-9-]+/([a-z0-9-]+)$#', $page, $found) !== 1) {
            return null;
        }
        $entry = Entry::query()->where('type', 'guide')->where('slug', $found[1])->first();

        return $entry === null ? null : ['type' => $entry->type->value, 'id' => $entry->id];
    }
}
