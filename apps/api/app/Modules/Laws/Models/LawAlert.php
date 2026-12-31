<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un texte officiel repéré par la veille.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Models;

use App\Modules\Laws\Enums\LawAlertStatus;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property string $reference
 * @property string $title
 * @property string $url
 * @property LawAlertStatus $status
 * @property Carbon|null $created_at
 */
final class LawAlert extends Model
{
    use HasUuids;

    protected $guarded = [];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['status' => LawAlertStatus::class];
    }
}
