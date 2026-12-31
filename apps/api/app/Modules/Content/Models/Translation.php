<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Traduction d'un seul texte.
 */

declare(strict_types=1);

namespace App\Modules\Content\Models;

use App\Modules\Content\Enums\TextStatus;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property string $entry_id
 * @property string $language
 * @property string $path
 * @property string $text
 * @property string $source
 * @property Carbon|null $validated_at
 */
final class Translation extends Model
{
    use HasUuids;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['validated_at' => 'datetime'];
    }

    /** @param string $original texte français d'aujourd'hui */
    public function statusFor(string $original): TextStatus
    {
        return match (true) {
            $this->source !== $original => TextStatus::Stale,
            $this->validated_at === null => TextStatus::Draft,
            default => TextStatus::Valid,
        };
    }
}
