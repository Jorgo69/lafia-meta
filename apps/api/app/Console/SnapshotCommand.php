<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrit la copie de secours du site : tout le contenu public en français, embarqué dans le site pour qu'il survive à une panne de l'API.
 */

declare(strict_types=1);

namespace App\Console;

use App\Modules\Site\Queries\ReadSite;
use App\Shared\Bus\Bus;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

#[Signature('lafia:snapshot')]
#[Description('Met à jour la copie de secours du site')]
final class SnapshotCommand extends Command
{
    public function handle(Bus $bus): int
    {
        $read = fn (string $path): mixed => json_decode((string) $bus->ask(new ReadSite($path, '')), flags: JSON_THROW_ON_ERROR);
        $list = $read('offline');
        $pages = ['offline' => $list];
        foreach ($list->paths as $path) {
            $pages[$path] = $read($path);
        }
        $this->write(config('lafia.snapshot.content'), $pages);
        // Réglages et urgences à part : ils vont aussi dans le téléphone, le reste non
        $this->write(config('lafia.snapshot.site'), $pages['site']);
        $this->line(count($pages).' contenus.');

        return self::SUCCESS;
    }

    private function write(string $file, mixed $data): void
    {
        File::ensureDirectoryExists(dirname($file));
        File::put($file, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR)."\n");
    }
}
