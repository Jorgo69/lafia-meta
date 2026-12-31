<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garde un rôle, sans laisser l'équipe sans responsable.
 */

declare(strict_types=1);

namespace App\Modules\Team\Handlers;

use App\Modules\Team\Commands\SaveRole;
use App\Modules\Team\Models\Role;
use App\Modules\Team\Services\LastManager;

final readonly class SaveRoleHandler
{
    public function __construct(private LastManager $lastManager) {}

    public function handle(SaveRole $command): Role
    {
        $role = $command->roleId === null ? new Role : Role::query()->findOrFail($command->roleId);
        $role->fill(['label' => $command->label, 'permissions' => $command->permissions])->save();
        $this->lastManager->check();

        return $role;
    }
}
