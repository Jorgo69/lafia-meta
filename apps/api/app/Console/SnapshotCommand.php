<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrit la copie de secours du site : tout le contenu public, dans chaque langue commencée, embarqué dans le site pour qu'il survive à une panne de l'API.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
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
        $read = fn (string $path, string $language = ''): mixed => json_decode((string) $bus->ask(new ReadSite($path, $language)), flags: JSON_THROW_ON_ERROR);
        $list = $read('offline');
        $pages = ['offline' => $list];
        foreach ($list->paths as $path) {
            $pages[$path] = $read($path);
        }
        // Une langue sans aucune traduction donnerait une copie de l'original ; l'original, lui, est déjà là
        $languages = array_filter(array_slice($pages['site']->languages, 1), fn (object $one): bool => $one->progress > 0);
        foreach ($languages as $language) {
            foreach ($list->paths as $path) {
                $pages["{$path}?language={$language->value}"] = $read($path, $language->value);
            }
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
