<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Adresses de l'API : le site public, puis l'admin.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

use App\Modules\Community\Controllers\HelpController;
use App\Modules\Community\Controllers\ProposalController;
use App\Modules\Community\Middleware\CommunityOpen;
use App\Modules\Content\Controllers\EntryController;
use App\Modules\Content\Controllers\OverviewController;
use App\Modules\Content\Controllers\TextController;
use App\Modules\Laws\Controllers\LawController;
use App\Modules\Site\Controllers\SiteController;
use App\Modules\Team\Controllers\SessionController;
use App\Modules\Team\Controllers\TeamController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->prefix('admin')->group(function (): void {
    Route::get('session/prepare', [SessionController::class, 'prepare']);
    Route::post('session', [SessionController::class, 'store'])->middleware('throttle:login');

    Route::middleware('allow')->group(function (): void {
        Route::get('session', [SessionController::class, 'show']);
        Route::delete('session', [SessionController::class, 'destroy']);
        Route::put('session/password', [SessionController::class, 'password'])->middleware('throttle:login');

        Route::get('schema', [OverviewController::class, 'schema']);
        Route::get('overview', [OverviewController::class, 'show']);
        Route::get('entries', [EntryController::class, 'index']);
        Route::get('entries/{entry}', [EntryController::class, 'show'])->whereUuid('entry');

        Route::middleware('allow:edit')->group(function (): void {
            Route::post('entries', [EntryController::class, 'store']);
            Route::put('entries/{entry}', [EntryController::class, 'update'])->whereUuid('entry');
            Route::delete('entries/{entry}/draft', [EntryController::class, 'dropDraft'])->whereUuid('entry');
            Route::delete('entries/{entry}', [EntryController::class, 'destroy'])->whereUuid('entry');
        });
        Route::middleware('allow:publish')->group(function (): void {
            Route::post('entries/{entry}/publish', [EntryController::class, 'publish'])->whereUuid('entry');
            Route::post('entries/{entry}/archive', [EntryController::class, 'archive'])->whereUuid('entry');
            Route::post('entries/order', [EntryController::class, 'reorder']);
        });
        Route::post('entries/confirm', [EntryController::class, 'confirm'])->middleware('allow:confirm');

        // Chacun ne voit que ce que son rôle lui permet de décider
        Route::get('proposals', [ProposalController::class, 'index']);
        Route::post('proposals/{proposal}', [ProposalController::class, 'decide'])->whereUuid('proposal');

        Route::middleware('allow:translate')->group(function (): void {
            Route::get('texts', [TextController::class, 'index']);
            Route::put('texts/{entry}', [TextController::class, 'update'])->whereUuid('entry');
        });
        Route::middleware('allow:laws')->group(function (): void {
            Route::get('laws', [LawController::class, 'index']);
            Route::post('laws/{alert}', [LawController::class, 'decide'])->whereUuid('alert');
        });
        Route::middleware('allow:team')->group(function (): void {
            Route::get('team', [TeamController::class, 'index']);
            Route::post('team/users', [TeamController::class, 'saveUser']);
            Route::put('team/users/{user}', [TeamController::class, 'saveUser'])->whereUuid('user');
            Route::post('team/roles', [TeamController::class, 'saveRole']);
            Route::put('team/roles/{role}', [TeamController::class, 'saveRole'])->whereUuid('role');
            Route::delete('team/roles/{role}', [TeamController::class, 'deleteRole'])->whereUuid('role');
        });
    });
});

// Ouvert à tous, sans compte : limité par connexion
Route::middleware(['throttle:community', CommunityOpen::class])->prefix('community')->group(function (): void {
    Route::get('texts', [HelpController::class, 'texts']);
    Route::post('translations', [HelpController::class, 'propose']);
    Route::post('corrections', [HelpController::class, 'report']);
    Route::post('proposals/{proposal}/vote', [HelpController::class, 'vote'])->whereUuid('proposal');
});

// En dernier : prend toute autre adresse
Route::get('{path}', SiteController::class)->where('path', '[a-z0-9-]+(/[a-z0-9-]+)?');
