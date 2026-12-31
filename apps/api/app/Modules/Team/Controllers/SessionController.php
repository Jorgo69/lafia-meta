<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Entrer, sortir, et savoir qui est là.
 */

declare(strict_types=1);

namespace App\Modules\Team\Controllers;

use App\Modules\Team\Commands\ChangePassword;
use App\Modules\Team\Models\User;
use App\Modules\Team\Requests\ChangePasswordRequest;
use App\Modules\Team\Requests\LoginRequest;
use App\Modules\Team\Resources\UserResource;
use App\Shared\Bus\Bus;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Contracts\Auth\StatefulGuard;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;

final readonly class SessionController
{
    public function __construct(private StatefulGuard $guard, private Bus $bus) {}

    public function show(Request $request): UserResource
    {
        return new UserResource($request->user());
    }

    /** Pose le cookie de session et celui qui protège les envois. */
    public function prepare(): Response
    {
        return new Response(status: 204);
    }

    /** @throws RuleBroken même message que l'adresse ou le mot de passe soit faux : on ne dit pas qui a un compte */
    public function store(LoginRequest $request): UserResource
    {
        if (! $this->guard->attempt([...$request->validated(), 'active' => true])) {
            throw new RuleBroken('Adresse ou mot de passe incorrect.');
        }
        $request->session()->regenerate();
        /** @var User $user */
        $user = $this->guard->user();
        $user->update(['last_login_at' => Carbon::now()]);

        return new UserResource($user);
    }

    public function destroy(Request $request): Response
    {
        $this->guard->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return new Response(status: 204);
    }

    public function password(ChangePasswordRequest $request): Response
    {
        $this->bus->run(new ChangePassword($request->user()->id, $request->session()->getId(), $request->validated('current'), $request->validated('next')));

        return new Response(status: 204);
    }
}
