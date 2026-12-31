<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garde une traduction avec l'original du moment. Vide, elle s'efface.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\SaveTranslation;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\OriginalTexts;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\TranslatableTexts;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Support\Carbon;

final readonly class SaveTranslationHandler
{
    public function __construct(private ContentSchema $schema, private TranslatableTexts $texts, private ContentVersion $version) {}

    /** @throws RuleBroken si la langue ou le texte n'existe pas (ou plus) */
    public function handle(SaveTranslation $command): null
    {
        $languages = Entry::query()->where('type', ContentType::Language)->where('archived', false)->orderBy('position')->pluck('slug');
        // La première langue est celle de l'original : elle se modifie, elle ne se traduit pas
        if (! $languages->skip(1)->contains($command->language)) {
            throw new RuleBroken('Cette langue ne se traduit pas ici.');
        }
        $entry = Entry::query()->findOrFail($command->entryId);
        $original = $this->texts->list($this->schema->of($entry->type), $entry->data ?? [])[$command->path] ?? null;
        if ($original === null) {
            throw new RuleBroken('Ce texte n\'existe plus dans l\'original. Recharge la page.');
        }
        // Traduit depuis un ancien texte : ce serait valider une phrase que personne n'a comparée
        if ($original['text'] !== $command->source) {
            throw new RuleBroken('Le texte d\'origine vient de changer. Recharge la page.');
        }
        $key = ['entry_id' => $entry->id, 'language' => $command->language, 'path' => $command->path];
        if (trim($command->text) === '') {
            Translation::query()->where($key)->delete();
        } else {
            if (($word = OriginalTexts::missingWord($original['text'], $command->text)) !== null) {
                throw new RuleBroken("Garde {$word} dans la traduction : le site le remplace.");
            }
            [$text, $source] = [trim($command->text), $original['text']];
            // Sans demande de montrer, le site garde ce qu'il montrait : on peut écrire tranquille
            $shown = $command->validated || $command->shown ? ['shown_text' => $text, 'shown_source' => $source, 'shown_reviewed' => $command->validated] : [];
            Translation::query()->updateOrCreate($key, ['text' => $text, 'source' => $source, 'validated_at' => $command->validated ? Carbon::now() : null, 'user_id' => $command->userId, ...$shown]);
        }
        $this->version->advance();

        return null;
    }
}
