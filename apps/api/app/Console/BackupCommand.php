<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Copie la base dans un fichier daté et ne garde que les dernières. Marche pendant que l'admin écrit.
 */

declare(strict_types=1);

namespace App\Console;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

#[Signature('lafia:backup')]
#[Description('Copie la base et garde les dernières copies')]
final class BackupCommand extends Command
{
    private const string NAME = 'lafia-';

    public function handle(): int
    {
        // Les autres bases ont leur propre outil (pg_dump, mysqldump)
        if (DB::getDriverName() !== 'sqlite') {
            $this->error('Cette copie marche avec SQLite seulement.');

            return self::FAILURE;
        }
        $folder = (string) config('lafia.backup.path');
        File::ensureDirectoryExists($folder, 0700);
        $file = $folder.'/'.self::NAME.now()->format('Y-m-d-His').'.sqlite';
        // Copie entière et cohérente, même si quelqu'un enregistre au même moment
        DB::statement('VACUUM INTO ?', [$file]);
        // Elle contient les comptes : lisible par l'application seulement
        File::chmod($file, 0600);
        $this->prune($folder);
        $this->line($file);

        return self::SUCCESS;
    }

    /** Efface les plus anciennes ; les noms datés se rangent tout seuls. */
    private function prune(string $folder): void
    {
        $files = collect(File::glob($folder.'/'.self::NAME.'*.sqlite'))->sort()->values();
        File::delete($files->slice(0, max(0, $files->count() - (int) config('lafia.backup.keep')))->all());
    }
}
