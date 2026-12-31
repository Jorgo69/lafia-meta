<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une ligne de l'historique d'un élément.
 */

declare(strict_types=1);

namespace App\Modules\Content\Models;

use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Team\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property RevisionAction $action
 * @property array<string, mixed>|null $data
 * @property int $number
 * @property Carbon|null $created_at
 * @property User|null $user
 */
final class Revision extends Model
{
    use HasUuids;

    public const null UPDATED_AT = null;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['action' => RevisionAction::class, 'data' => 'array', 'number' => 'integer'];
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
