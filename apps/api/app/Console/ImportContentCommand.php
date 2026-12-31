<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ajoute les contenus de départ qui manquent. Peut se relancer : rien d'existant n'est touché.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Console;

use App\Modules\Content\Commands\ImportContent;
use App\Modules\Content\Commands\ImportTranslations;
use App\Modules\Content\Enums\ContentType;
use App\Shared\Bus\Bus;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('lafia:import')]
#[Description('Ajoute les contenus de départ qui manquent')]
final class ImportContentCommand extends Command
{
    /** Ce dont les autres parlent d'abord : un code a besoin de son réseau. */
    private const array FIRST = [ContentType::Language, ContentType::Network, ContentType::EmergencyGroup, ContentType::EmergencyNumber, ContentType::Topic, ContentType::TipCategory];

    public function handle(Bus $bus): int
    {
        $others = array_filter(ContentType::cases(), fn (ContentType $type): bool => ! in_array($type, self::FIRST, true));
        foreach ([...self::FIRST, ...$others] as $type) {
            $file = config('lafia.content_path')."/{$type->value}.json";
            if (! is_file($file)) {
                continue;
            }
            try {
                $added = $bus->run(new ImportContent($type, json_decode((string) file_get_contents($file), true, flags: JSON_THROW_ON_ERROR)));
                $this->line("{$type->value} : {$added}");
            } catch (RuleBroken $refused) {
                $this->error("{$type->value} : ".json_encode($refused->errors, JSON_UNESCAPED_UNICODE));

                return self::FAILURE;
            }
        }

        // Après les contenus : une traduction se pose sur un texte qui existe
        foreach (glob(config('lafia.content_path').'/translations/*.json') ?: [] as $file) {
            $language = basename($file, '.json');
            $added = $bus->run(new ImportTranslations($language, json_decode((string) file_get_contents($file), true, flags: JSON_THROW_ON_ERROR)));
            $this->line("traductions {$language} : {$added}");
        }

        return self::SUCCESS;
    }
}
