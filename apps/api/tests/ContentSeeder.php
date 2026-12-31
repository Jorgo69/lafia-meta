<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenus de départ, mis une seule fois pour toute la suite : chaque test annule ensuite ses propres changements.
 */

declare(strict_types=1);

namespace Tests;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Artisan;

final class ContentSeeder extends Seeder
{
    public function run(): void
    {
        Artisan::call('lafia:import');
    }
}
