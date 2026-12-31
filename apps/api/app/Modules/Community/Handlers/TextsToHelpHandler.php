<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Choisit les textes où l'aide compte le plus : d'abord ceux qui attendent une confirmation, puis les manquants, puis les pas relus.
 */

declare(strict_types=1);

namespace App\Modules\Community\Handlers;

use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Queries\TextsToHelp;
use App\Modules\Content\DTOs\TextToTranslate;
use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Content\Enums\TextStatus;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Modules\Content\Queries\ListTexts;
use App\Shared\Bus\Bus;

final readonly class TextsToHelpHandler
{
    private const int SHOWN = 5;

    /** Ce que tout le monde voit en premier. */
    private const array FIRST = [T::Emergency, T::EmergencyNumber, T::EmergencyGroup, T::Settings, T::Home, T::Topic, T::Texts, T::Guide];

    public function __construct(private Bus $bus) {}

    /** @return array{total: int, texts: list<array<string, mixed>>} */
    public function handle(TextsToHelp $query): array
    {
        // La première langue est celle de l'original : rien à y traduire
        $visible = Entry::query()->where('type', T::Language)->where('archived', false)->orderBy('position')->get()->skip(1)->firstWhere('slug', $query->language)->data['visible'] ?? false;
        $all = $visible ? collect($this->bus->ask(new ListTexts($query->language)))->filter(fn (TextToTranslate $one): bool => $one->status !== TextStatus::Valid) : collect();
        $proposals = Proposal::query()->where(['kind' => ProposalKind::Translation, 'language' => $query->language])->whereIn('status', ProposalStatus::open())->orderByDesc('confirmations')->get()
            ->groupBy(fn (Proposal $one): string => $one->entry_id.$one->path);
        $waiting = fn (TextToTranslate $one): array => $proposals->get($one->entryId.$one->path, collect())->where('source', $one->source)
            ->map(fn (Proposal $proposal): array => ['id' => $proposal->id, 'text' => $proposal->text, 'confirmations' => $proposal->confirmations])->values()->all();
        $rank = fn (TextToTranslate $one): array => [$waiting($one) === [] ? 1 : 0, $one->shown ? 1 : 0, ($place = array_search($one->type, self::FIRST, true)) === false ? count(self::FIRST) : $place];
        $shown = $all->sortBy($rank)->values()->slice($query->skip, self::SHOWN)->values();
        $seen = Translation::query()->where('language', $query->language)->whereIn('entry_id', $shown->pluck('entryId'))->get()->keyBy(fn (Translation $one): string => $one->entry_id.$one->path);

        return ['total' => $all->count(), 'texts' => $shown->map(fn (TextToTranslate $one): array => [
            'entryId' => $one->entryId, 'path' => $one->path, 'label' => $one->label, 'source' => $one->source,
            // Ce que le site montre, jamais le brouillon de l'équipe
            'current' => $one->shown ? (string) $seen->get($one->entryId.$one->path)?->shown_text : '',
            'proposals' => $waiting($one),
        ])->all()];
    }
}
