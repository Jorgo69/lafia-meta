<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu publié, dans la langue demandée. Une traduction se montre même avant relecture, avec le français à côté ; si l'original a changé, le français revient.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType;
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

    /** Au moins un texte de cette langue est montré. */
    private bool $served = false;

    public function __construct(private readonly ContentSchema $schema, private readonly TranslatableTexts $texts) {}

    /** Charge tout le contenu d'une langue ; rien n'est gardé d'une demande à l'autre. */
    public function open(string $language): self
    {
        $this->language = $language;
        $this->served = false;
        $this->entries = Entry::query()->whereNotNull('data')->where('archived', false)->orderBy('position')
            ->with(['translations' => fn ($found) => $found->where('language', $language)->whereNotNull('shown_text')])->get()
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
        return $this->find($type, $type->value) ?? new PublishedEntry($type->value, [], '');
    }

    /** Langue réellement lue : celle demandée dès qu'un seul de ses textes est montré, sinon l'original. */
    public function servedLanguage(): string
    {
        return $this->served ? $this->language : (string) ($this->all(ContentType::Language)->keys()->first() ?? 'fr');
    }

    private function translate(Entry $entry): PublishedEntry
    {
        $definition = $this->schema->of($entry->type);
        $data = $entry->data ?? [];
        if ($entry->translations->isEmpty()) {
            return new PublishedEntry($entry->slug, $data, $entry->checkedDay());
        }
        $originals = $this->texts->list($definition, $data);
        $ready = $entry->translations->filter(fn (Translation $one): bool => isset($originals[$one->path]) && $one->isShownFor($originals[$one->path]['text']));
        $this->served = $this->served || $ready->isNotEmpty();
        // Pas relue : la personne doit pouvoir comparer, une erreur sur un délai ou un geste peut nuire
        $unreviewed = $ready->contains(fn (Translation $one): bool => ! $one->shown_reviewed);

        return new PublishedEntry($entry->slug, $this->texts->apply($definition, $data, $ready->pluck('shown_text', 'path')->all()), $entry->checkedDay(), $unreviewed ? $data : []);
    }
}
