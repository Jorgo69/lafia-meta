<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Textes d'origine des boutons et messages, écrits dans le code du site. L'admin n'enregistre que ce qui change.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

/** Lit contract/texts.json, écrit par `npm run generate:texts` dans apps/web. */
final class OriginalTexts
{
    /** Une adresse ou un code de langue se règle, mais ne se traduit pas. */
    private const string NOT_WORDS = '#^(https://|[a-z]{2}-[A-Z]{2}$)#';

    /** @var array{site: array<string, string>, components: array<string, string>}|null */
    private ?array $texts = null;

    /** @return array{site: array<string, string>, components: array<string, string>} */
    public function all(): array
    {
        return $this->texts ??= json_decode((string) file_get_contents(base_path('contract/texts.json')), true, flags: JSON_THROW_ON_ERROR);
    }

    /** Mots entre accolades de l'original qui manquent : sans eux, le nombre ou le nom disparaîtrait de l'écran. */
    public static function missingWord(string $original, string $text): ?string
    {
        preg_match_all('/\{\w+\}/', $original, $words);

        return array_find($words[0], fn (string $word): bool => ! str_contains($text, $word));
    }

    /**
     * Tous les textes à traduire : ceux d'origine, remplacés par ceux que l'équipe a changés.
     *
     * @param  array<string, mixed>  $changed
     * @return array<string, array<string, string>>
     */
    public function toTranslate(array $changed): array
    {
        $texts = [];
        foreach ($this->all() as $family => $originals) {
            $texts[$family] = array_filter([...$originals, ...($changed[$family] ?? [])], fn (string $text): bool => preg_match(self::NOT_WORDS, $text) !== 1);
        }

        return $texts;
    }
}
