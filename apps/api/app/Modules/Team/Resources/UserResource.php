<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une personne de l'équipe, pour l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Team\Resources;

use App\Modules\Team\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin User */
final class UserResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'active' => $this->active,
            'lastLoginAt' => $this->last_login_at?->toIso8601String() ?? '',
            'role' => new RoleResource($this->role),
        ];
    }
}
