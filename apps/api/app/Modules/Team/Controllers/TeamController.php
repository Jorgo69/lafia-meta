<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Personnes et rôles.
 */

declare(strict_types=1);

namespace App\Modules\Team\Controllers;

use App\Modules\Team\Commands\DeleteRole;
use App\Modules\Team\Commands\SaveRole;
use App\Modules\Team\Commands\SaveUser;
use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\Role;
use App\Modules\Team\Models\User;
use App\Modules\Team\Requests\SaveRoleRequest;
use App\Modules\Team\Requests\SaveUserRequest;
use App\Modules\Team\Resources\RoleResource;
use App\Modules\Team\Resources\UserResource;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final readonly class TeamController
{
    public function __construct(private Bus $bus) {}

    /** Tout ce que montre la page Équipe. */
    public function index(): JsonResponse
    {
        return new JsonResponse([
            'users' => UserResource::collection(User::query()->with('role')->orderBy('name')->get()),
            'roles' => RoleResource::collection(Role::query()->orderBy('label')->get()),
            'permissions' => array_map(fn (Permission $one): array => ['value' => $one->value, 'label' => $one->label()], Permission::cases()),
        ]);
    }

    /** @param string|null $user vide : une nouvelle personne */
    public function saveUser(SaveUserRequest $request, ?string $user = null): UserResource
    {
        return new UserResource($this->bus->run(new SaveUser($user, $request->validated('name'), $request->validated('email'), $request->validated('roleId'), $request->boolean('active'), $request->validated('password'))));
    }

    /** @param string|null $role vide : un nouveau rôle */
    public function saveRole(SaveRoleRequest $request, ?string $role = null): RoleResource
    {
        return new RoleResource($this->bus->run(new SaveRole($role, $request->validated('label'), $request->validated('permissions'))));
    }

    public function deleteRole(string $role): Response
    {
        $this->bus->run(new DeleteRole($role));

        return new Response(status: 204);
    }
}
