<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Règles communes : rien ne passe en silence, mots de passe solides, essais de connexion limités.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Providers;

use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\DesignVocabulary;
use App\Modules\Content\Schema\OriginalTexts;
use App\Shared\Database\QueuedSqliteConnection;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Contracts\Auth\Factory;
use Illuminate\Contracts\Auth\StatefulGuard;
use Illuminate\Database\Connection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

final class AppServiceProvider extends ServiceProvider
{
    private const int LOGIN_TRIES = 5;

    private const int PASSWORD_LENGTH = 12;

    public function register(): void
    {
        Connection::resolverFor('sqlite', fn (mixed $pdo, string $database, string $prefix, array $config): QueuedSqliteConnection => new QueuedSqliteConnection($pdo, $database, $prefix, $config));
        $this->app->singleton(ContentSchema::class);
        $this->app->singleton(DesignVocabulary::class);
        $this->app->singleton(OriginalTexts::class);
        $this->app->bind(StatefulGuard::class, fn ($app): StatefulGuard => $app->make(Factory::class)->guard('web'));
    }

    public function boot(): void
    {
        // Une relation oubliée ou un champ mal écrit s'arrête tout de suite, au lieu de ralentir ou de mentir
        Model::shouldBeStrict(! $this->app->isProduction());
        // Une liste est une liste : pas d'enveloppe « data » autour
        JsonResource::withoutWrapping();
        Password::defaults(fn (): Password => Password::min(self::PASSWORD_LENGTH));
        // Large : au Bénin, beaucoup de téléphones partagent la même adresse
        RateLimiter::for('community', fn (Request $request): Limit => Limit::perMinute((int) config('lafia.community.per_minute'))->by($request->ip()));
        RateLimiter::for('login', fn (Request $request): Limit => Limit::perMinute(self::LOGIN_TRIES)->by(Str::lower($request->string('email')->toString()).'|'.$request->ip()));
    }
}
