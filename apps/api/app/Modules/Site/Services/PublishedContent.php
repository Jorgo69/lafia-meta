<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu publié, dans la langue demandée. Une traduction ne sert que si elle est validée et que l'original n'a pas changé ; sinon le français reste.
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\TranslatableTexts;
use App\Modules\Site\DTOs\PublishedEntry;
use Illuminate\Support\Collection;

final class PublishedContent
{
    /** @var Collection<string, Collection<string, PublishedEntry>>|null */
    private ?Collection $entries = null;

    private string $language = '';

    public function __construct(private readonly ContentSchema $schema, private readonly TranslatableTexts $texts) {}

    /** Charge tout le contenu d'une langue ; rien n'est gardé d'une demande à l'autre. */
    public function open(string $language): self
    {
        $this->language = $language;
        $this->entries = Entry::query()->whereNotNull('data')->where('archived', false)->orderBy('position')
            ->with(['translations' => fn ($found) => $found->where('language', $language)->whereNotNull('validated_at')])->get()
            ->groupBy(fn (Entry $entry): string => $entry->type->value)
            ->map(fn (Collection $list): Collection => $list->map($this->translate(...))->keyBy('slug'));

        return $this;
    }

    /** @return Collection<string, PublishedEntry> par repère, dans l'ordre choisi */
    public function all(ContentType $type): Collection
    {
        return $this->entries?->get($type->value) ?? collect();
    }

    public function find(ContentType $type, string $slug): ?PublishedEntry
    {
        return $this->all($type)->get($slug);
    }

    /** Élément unique : son repère est le nom de sa nature. */
    public function single(ContentType $type): PublishedEntry
    {
        return $this->find($type, $type->value) ?? new PublishedEntry($type->value, [], '', false);
    }

    /** Langue réellement lue : celle demandée si l'accueil et le menu y sont, sinon l'original. */
    public function servedLanguage(): string
    {
        $original = (string) ($this->all(ContentType::Language)->keys()->first() ?? 'fr');
        $translated = $this->single(ContentType::Home)->translated && $this->single(ContentType::Settings)->translated;

        return $translated ? $this->language : $original;
    }

    private function translate(Entry $entry): PublishedEntry
    {
        $definition = $this->schema->of($entry->type);
        $data = $entry->data ?? [];
        if ($entry->translations->isEmpty()) {
            return new PublishedEntry($entry->slug, $data, $entry->checkedDay(), false);
        }
        $originals = $this->texts->list($definition, $data);
        $ready = $entry->translations->filter(fn (Translation $one): bool => isset($originals[$one->path]) && $one->statusFor($originals[$one->path]['text']) === TextStatus::Valid)->pluck('text', 'path')->all();

        return new PublishedEntry($entry->slug, $this->texts->apply($definition, $data, $ready), $entry->checkedDay(), count($ready) === count($originals));
    }
}
