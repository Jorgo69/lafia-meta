<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Crée le premier compte de l'admin. Le mot de passe se tape, il n'est ni affiché ni gardé dans l'historique du terminal.
 */

declare(strict_types=1);

namespace App\Console;

use App\Modules\Team\Commands\SaveUser;
use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\Role;
use App\Shared\Bus\Bus;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

#[Signature('lafia:manager')]
#[Description('Crée un compte qui a tous les droits')]
final class CreateManagerCommand extends Command
{
    private const string ROLE = 'Responsable';

    public function handle(Bus $bus): int
    {
        $asked = ['name' => $this->ask('Nom'), 'email' => $this->ask('Adresse email'), 'password' => $this->secret('Mot de passe (12 caractères au moins)')];
        $check = Validator::make($asked, ['name' => ['required', 'max:120'], 'email' => ['required', 'email', 'unique:users,email'], 'password' => ['required', Password::defaults()]]);
        if ($check->fails()) {
            foreach ($check->errors()->all() as $message) {
                $this->error($message);
            }

            return self::FAILURE;
        }
        // Le rôle naît avant sa première personne : la règle « il en faut toujours une » se vérifie à la fin
        $role = Role::query()->firstOrCreate(['label' => self::ROLE], ['permissions' => array_column(Permission::cases(), 'value')]);
        $bus->run(new SaveUser(null, $asked['name'], $asked['email'], $role->id, true, $asked['password']));
        $this->info('Compte créé.');

        return self::SUCCESS;
    }
}
