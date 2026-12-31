<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Ferme l'aide des visiteurs quand l'équipe l'a coupée dans les réglages.
 */

declare(strict_types=1);

namespace App\Modules\Community\Middleware;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final class CommunityOpen
{
    public function handle(Request $request, Closure $next): Response
    {
        $settings = Entry::query()->where('type', ContentType::Settings)->first()?->data;
        abort_unless((bool) ($settings['communityOpen'] ?? true), 403, 'Les propositions sont fermées pour le moment.');

        return $next($request);
    }
}
