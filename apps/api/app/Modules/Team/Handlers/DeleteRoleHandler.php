<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Supprime un rôle libre.
 */

declare(strict_types=1);

namespace App\Modules\Team\Handlers;

use App\Modules\Team\Commands\DeleteRole;
use App\Modules\Team\Models\Role;
use App\Shared\Exceptions\RuleBroken;

final class DeleteRoleHandler
{
    /** @throws RuleBroken si quelqu'un porte ce rôle */
    public function handle(DeleteRole $command): null
    {
        $role = Role::query()->findOrFail($command->roleId);
        if ($role->users()->exists()) {
            throw new RuleBroken('Des personnes ont encore ce rôle. Donne-leur-en un autre d\'abord.');
        }
        $role->delete();

        return null;
    }
}
