<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ajoute ou modifie une personne. Lui retirer l'accès ou changer son mot de passe ferme ses sessions ouvertes.
 */

declare(strict_types=1);

namespace App\Modules\Team\Handlers;

use App\Modules\Team\Commands\SaveUser;
use App\Modules\Team\Models\User;
use App\Modules\Team\Services\LastManager;
use Illuminate\Database\ConnectionInterface;

final readonly class SaveUserHandler
{
    public function __construct(private LastManager $lastManager, private ConnectionInterface $database) {}

    public function handle(SaveUser $command): User
    {
        $user = $command->userId === null ? new User : User::query()->findOrFail($command->userId);
        $user->fill(['name' => $command->name, 'email' => $command->email, 'role_id' => $command->roleId, 'active' => $command->active]);
        if ($command->password !== null) {
            $user->password = $command->password;
        }
        $user->save();
        if ($command->password !== null || ! $command->active) {
            $this->database->table('sessions')->where('user_id', $user->id)->delete();
        }
        $this->lastManager->check();

        return $user->load('role');
    }
}
