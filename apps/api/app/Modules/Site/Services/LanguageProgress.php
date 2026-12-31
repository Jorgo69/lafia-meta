<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Où en est chaque langue : part des textes montrés, et si tout est relu.
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\TranslatableTexts;
use App\Modules\Site\DTOs\PublishedEntry;

final readonly class LanguageProgress
{
    private const int FULL = 100;

    public function __construct(private ContentSchema $schema, private TranslatableTexts $texts) {}

    /** @return list<array{value: string, label: string, rightToLeft: bool, progress: int, reviewed: bool}> langues proposées, l'original d'abord */
    public function build(PublishedContent $content): array
    {
        [$total, $shown, $reviewed] = $this->count();
        $original = $content->all(ContentType::Language)->keys()->first();

        return $content->all(ContentType::Language)->filter(fn (PublishedEntry $one): bool => (bool) ($one->data['visible'] ?? false))->map(function (PublishedEntry $one) use ($original, $total, $shown, $reviewed): array {
            $isOriginal = $one->slug === $original;
            $count = $shown[$one->slug] ?? 0;
            $percent = $total === 0 ? 0 : intdiv($count * self::FULL, $total);

            return [
                'value' => $one->slug,
                'label' => $one->text('label'),
                'rightToLeft' => (bool) ($one->data['rightToLeft'] ?? false),
                // Un seul texte traduit compte déjà : 0 veut dire « rien du tout »
                'progress' => $isOriginal ? self::FULL : ($count > 0 ? max(1, $percent) : 0),
                'reviewed' => $isOriginal || ($count > 0 && ($reviewed[$one->slug] ?? 0) === $total),
            ];
        })->values()->all();
    }

    /** @return array{int, array<string, int>, array<string, int>} nombre de textes, puis montrés et relus par langue */
    private function count(): array
    {
        [$total, $shown, $reviewed] = [0, [], []];
        foreach (Entry::query()->whereNotNull('data')->where('archived', false)->with(['translations' => fn ($found) => $found->whereNotNull('shown_text')])->get() as $entry) {
            $originals = $this->texts->list($this->schema->of($entry->type), $entry->data ?? []);
            $total += count($originals);
            foreach ($entry->translations as $one) {
                /** @var Translation $one */
                if (isset($originals[$one->path]) && $one->isShownFor($originals[$one->path]['text'])) {
                    $shown[$one->language] = ($shown[$one->language] ?? 0) + 1;
                    $reviewed[$one->language] = ($reviewed[$one->language] ?? 0) + ($one->shown_reviewed ? 1 : 0);
                }
            }
        }

        return [$total, $shown, $reviewed];
    }
}
