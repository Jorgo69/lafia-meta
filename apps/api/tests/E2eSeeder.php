<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Comptes et loi d'essai pour les parcours de l'admin, dans une base à part. Jamais en ligne.
 */

declare(strict_types=1);

namespace Tests;

use App\Modules\Laws\Enums\LawAlertStatus;
use App\Modules\Laws\Models\LawAlert;
use App\Modules\Team\Models\Role;
use App\Modules\Team\Models\User;
use Illuminate\Database\Seeder;

final class E2eSeeder extends Seeder
{
    /** Écrit aussi dans apps/admin/e2e/accounts.ts. */
    private const string PASSWORD = 'mot-de-passe-d-essai';

    public function run(): void
    {
        foreach (['responsable' => 'Responsable', 'traduction' => 'Traduction'] as $name => $role) {
            User::query()->create(['name' => ucfirst($name), 'email' => "{$name}@example.com", 'password' => self::PASSWORD, 'role_id' => Role::query()->where('label', $role)->sole()->id, 'active' => true]);
        }
        // Une par navigateur : les parcours avancent en même temps
        foreach (['01', '02', '03', '04', '05'] as $number) {
            LawAlert::query()->create(['reference' => "Loi n° 2027-{$number} du 5 janvier 2027", 'title' => 'Texte d\'essai', 'url' => "https://sgg.gouv.bj/doc/loi-2027-{$number}/", 'status' => LawAlertStatus::New]);
        }
    }
}
