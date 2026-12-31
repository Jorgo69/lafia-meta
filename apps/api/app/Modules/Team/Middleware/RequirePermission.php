<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Laisse passer une personne connectée, active, dont le rôle permet l'action. Sans nom d'action : être connecté suffit.
 */

declare(strict_types=1);

namespace App\Modules\Team\Middleware;

use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final class RequirePermission
{
    public function handle(Request $request, Closure $next, ?string $permission = null): Response
    {
        $user = $request->user();
        // Accès retiré pendant une session ouverte : elle s'arrête ici
        abort_unless($user instanceof User && $user->active, 401, 'Connecte-toi.');
        abort_unless($permission === null || $user->allows(Permission::from($permission)), 403, 'Ton rôle ne le permet pas.');

        return $next($request);
    }
}
