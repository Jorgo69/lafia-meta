<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Traduction d'un seul texte.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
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
 * @property string|null $shown_text ce que le site montre
 * @property string|null $shown_source
 * @property bool $shown_reviewed
 */
final class Translation extends Model
{
    use HasUuids;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['validated_at' => 'datetime', 'shown_reviewed' => 'boolean'];
    }

    /** Le site la montre-t-il ? Une traduction d'un ancien texte serait fausse. */
    public function isShownFor(string $original): bool
    {
        return $this->shown_text !== null && $this->shown_source === $original;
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
