<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Empêche de perdre la dernière personne capable de gérer l'équipe : plus personne ne pourrait rouvrir l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Team\Services;

use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\User;
use App\Shared\Exceptions\RuleBroken;

final class LastManager
{
    /** À appeler après le changement, dans la même transaction : s'il ne reste personne, tout est annulé. */
    public function check(): void
    {
        $left = User::query()->with('role')->where('active', true)->get()->contains(fn (User $user): bool => $user->allows(Permission::Team));
        if (! $left) {
            throw new RuleBroken('Il faut toujours une personne qui gère l\'équipe.');
        }
    }
}
