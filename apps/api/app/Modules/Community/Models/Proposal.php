<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Une proposition venue du site.
 */

declare(strict_types=1);

namespace App\Modules\Community\Models;

use App\Modules\Community\Enums\CorrectionReason;
use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Content\Models\Entry;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property ProposalKind $kind
 * @property ProposalStatus $status
 * @property string|null $entry_id
 * @property string|null $path
 * @property string|null $language
 * @property string|null $source
 * @property string|null $page
 * @property CorrectionReason|null $reason
 * @property string $text
 * @property int $confirmations
 * @property int $objections
 * @property Carbon|null $created_at
 * @property Entry|null $entry
 */
final class Proposal extends Model
{
    use HasUuids;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['kind' => ProposalKind::class, 'status' => ProposalStatus::class, 'reason' => CorrectionReason::class];
    }

    /** @return BelongsTo<Entry, $this> */
    public function entry(): BelongsTo
    {
        return $this->belongsTo(Entry::class);
    }
}
