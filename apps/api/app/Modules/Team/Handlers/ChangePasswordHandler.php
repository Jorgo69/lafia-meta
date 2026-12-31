<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Vérifie l'ancien mot de passe avant de prendre le nouveau.
 */

declare(strict_types=1);

namespace App\Modules\Team\Handlers;

use App\Modules\Team\Commands\ChangePassword;
use App\Modules\Team\Models\User;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Contracts\Hashing\Hasher;
use Illuminate\Database\ConnectionInterface;

final readonly class ChangePasswordHandler
{
    public function __construct(private Hasher $hasher, private ConnectionInterface $database) {}

    /** @throws RuleBroken si l'ancien mot de passe est faux */
    public function handle(ChangePassword $command): null
    {
        $user = User::query()->findOrFail($command->userId);
        if (! $this->hasher->check($command->current, $user->password)) {
            throw new RuleBroken('Ce n\'est pas ton mot de passe actuel.', ['current' => 'Ce n\'est pas ton mot de passe actuel.']);
        }
        $user->update(['password' => $command->next]);
        // Une session volée ou oubliée ailleurs se ferme ; celle-ci continue
        $this->database->table('sessions')->where('user_id', $user->id)->where('id', '!=', $command->sessionId)->delete();

        return null;
    }
}
