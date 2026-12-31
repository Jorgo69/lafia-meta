<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Créer un rôle ou changer ce qu'il permet.
 */

declare(strict_types=1);

namespace App\Modules\Team\Commands;

use App\Shared\Bus\Command;

final readonly class SaveRole implements Command
{
    /** @param list<string> $permissions */
    public function __construct(public ?string $roleId, public string $label, public array $permissions) {}
}
