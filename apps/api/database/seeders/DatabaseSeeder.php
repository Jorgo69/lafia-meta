<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Rôles de départ. Les contenus s'ajoutent avec « php artisan lafia:import ».
 */

declare(strict_types=1);

namespace Database\Seeders;

use App\Modules\Team\Enums\Permission as P;
use App\Modules\Team\Models\Role;
use Illuminate\Database\Seeder;

final class DatabaseSeeder extends Seeder
{
    /** Tous modifiables ensuite dans l'admin. */
    private const array ROLES = [
        'Responsable' => [P::Edit, P::Publish, P::Confirm, P::Translate, P::Laws, P::Settings, P::Team],
        'Rédaction' => [P::Edit, P::Publish, P::Laws],
        'Juriste' => [P::Edit, P::Confirm, P::Laws],
        'Traduction' => [P::Translate],
    ];

    public function run(): void
    {
        foreach (self::ROLES as $label => $permissions) {
            Role::query()->firstOrCreate(['label' => $label], ['permissions' => array_map(fn (P $one): string => $one->value, $permissions)]);
        }
    }
}
