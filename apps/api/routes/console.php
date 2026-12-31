<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tâches programmées.
 */

declare(strict_types=1);

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;

// Chaque matin : les lois sortent en semaine, une fois par jour suffit
Schedule::command('lafia:watch-laws')->dailyAt('06:30')->withoutOverlapping();
// Avant la veille : la copie du matin précède tout changement
Schedule::command('lafia:backup')->dailyAt('05:30');
// Les réponses d'anciennes versions du contenu ne sont plus jamais relues : Laravel ne les efface pas seul
Schedule::call(fn () => DB::table('cache')->where('expiration', '<', now()->getTimestamp())->delete())->name('lafia:sweep')->dailyAt('05:20');
