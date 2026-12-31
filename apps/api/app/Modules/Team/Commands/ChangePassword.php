<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Changer son propre mot de passe.
 */

declare(strict_types=1);

namespace App\Modules\Team\Commands;

use App\Shared\Bus\Command;
use SensitiveParameter;

final readonly class ChangePassword implements Command
{
    public function __construct(public string $userId, public string $sessionId, #[SensitiveParameter] public string $current, #[SensitiveParameter] public string $next) {}
}
