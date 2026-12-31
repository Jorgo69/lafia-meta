<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ajouter une personne, ou changer son nom, son rôle, son accès.
 */

declare(strict_types=1);

namespace App\Modules\Team\Commands;

use App\Shared\Bus\Command;
use SensitiveParameter;

final readonly class SaveUser implements Command
{
    /** @param string|null $password obligatoire pour une nouvelle personne ; vide : inchangé */
    public function __construct(public ?string $userId, public string $name, public string $email, public string $roleId, public bool $active, #[SensitiveParameter] public ?string $password) {}
}
