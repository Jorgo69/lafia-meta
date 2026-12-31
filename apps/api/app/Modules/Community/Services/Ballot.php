<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Compte les avis, un par téléphone, et montre une traduction assez confirmée.
 */

declare(strict_types=1);

namespace App\Modules\Community\Services;

use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Models\ProposalVote;
use App\Modules\Content\Commands\SaveTranslation;
use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Shared\Bus\Bus;
use App\Shared\Exceptions\RuleBroken;

final readonly class Ballot
{
    /** Titres, menus et boutons : là, une erreur gêne sans blesser. Secours, droits, codes et conseils attendent toujours l'équipe. */
    private const array HARMLESS = [T::Home, T::More, T::Topic, T::Citizen, T::TipCategory, T::Settings, T::Texts];

    public function __construct(private Bus $bus) {}

    /** Enregistre un avis ; changer d'avis remplace le premier. */
    public function cast(Proposal $proposal, string $voter, bool $agrees): void
    {
        ProposalVote::query()->updateOrCreate(['proposal_id' => $proposal->id, 'voter' => $voter], ['agrees' => $agrees]);
        $votes = ProposalVote::query()->where('proposal_id', $proposal->id)->get();
        $proposal->update(['confirmations' => $votes->where('agrees', true)->count(), 'objections' => $votes->where('agrees', false)->count()]);
        $this->show($proposal);
    }

    /** Assez de gens d'accord : la traduction se montre, avec la mention « pas encore relue ». */
    private function show(Proposal $proposal): void
    {
        $enough = $proposal->confirmations - $proposal->objections >= (int) config('lafia.community.confirmations');
        if ($proposal->kind !== ProposalKind::Translation || $proposal->status !== ProposalStatus::New || ! $enough || ! $this->allowed()) {
            return;
        }
        $entry = $proposal->entry;
        $current = Translation::query()->where(['entry_id' => $proposal->entry_id, 'language' => $proposal->language, 'path' => $proposal->path])->first();
        // Ce que l'équipe a relu ne se remplace pas par un vote
        if ($entry === null || ! in_array($entry->type, self::HARMLESS, true) || ($current !== null && $current->shown_reviewed)) {
            return;
        }
        // Un chiffre peut être un numéro d'urgence, même dans un bouton : l'équipe regarde
        if (preg_match('/\p{N}/u', $proposal->source.$proposal->text) === 1) {
            return;
        }
        try {
            $this->bus->run(new SaveTranslation($entry->id, (string) $proposal->language, (string) $proposal->path, (string) $proposal->source, $proposal->text, false, null, true));
        } catch (RuleBroken) {
            // L'original a changé entre-temps : l'avis compte, l'équipe verra
            return;
        }
        $proposal->update(['status' => ProposalStatus::Shown]);
    }

    /** L'équipe peut tout garder sous sa main, dans Réglages. */
    private function allowed(): bool
    {
        return (bool) (Entry::query()->where('type', T::Settings)->first()->data['communityShows'] ?? true);
    }
}
