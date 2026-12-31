<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément de contenu : ce que le site montre, et les changements en attente.
 */

declare(strict_types=1);

namespace App\Modules\Content\Models;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\EntryStatus;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property ContentType $type
 * @property string $slug
 * @property int $position
 * @property array<string, mixed>|null $data
 * @property array<string, mixed>|null $draft
 * @property bool $archived
 * @property Carbon|null $checked_on
 * @property string|null $checked_by
 * @property Carbon|null $published_at
 * @property Carbon|null $updated_at
 */
final class Entry extends Model
{
    use HasUuids;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['type' => ContentType::class, 'data' => 'array', 'draft' => 'array', 'archived' => 'boolean', 'checked_on' => 'date', 'published_at' => 'datetime', 'position' => 'integer'];
    }

    /** @return HasMany<Translation, $this> */
    public function translations(): HasMany
    {
        return $this->hasMany(Translation::class);
    }

    /** @return HasMany<Revision, $this> */
    public function revisions(): HasMany
    {
        return $this->hasMany(Revision::class);
    }

    public function status(): EntryStatus
    {
        return match (true) {
            $this->archived => EntryStatus::Archived,
            $this->data === null => EntryStatus::Draft,
            $this->draft !== null => EntryStatus::Changed,
            default => EntryStatus::Published,
        };
    }

    /** Empreinte de ce que l'équipe voit : elle change dès que quelqu'un écrit, publie ou retire. */
    public function edition(): string
    {
        return hash('xxh128', json_encode([$this->data, $this->draft, $this->archived], JSON_THROW_ON_ERROR));
    }

    /** @return array<string, mixed> ce que l'équipe modifie : le brouillon, sinon ce qui est publié */
    public function working(): array
    {
        return $this->draft ?? $this->data ?? [];
    }

    /** Jour de confirmation (« 2026-12-31 ») ; vide : pas confirmé. */
    public function checkedDay(): string
    {
        return $this->checked_on?->toDateString() ?? '';
    }
}
