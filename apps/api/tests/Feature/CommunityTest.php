<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Aide des visiteurs : proposer, confirmer, signaler, puis décision de l'équipe.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Community\Models\Proposal;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Team\Enums\Permission;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

final class CommunityTest extends TestCase
{
    /** Quelqu'un propose une traduction en dendi. */
    private function propose(string $id, string $path, string $source, string $text, ?string $phone = null): TestResponse
    {
        return $this->postJson('/api/v1/community/translations', ['entryId' => $id, 'language' => 'ddn', 'path' => $path, 'source' => $source, 'text' => $text, 'phone' => $phone ?? (string) Str::uuid()]);
    }

    private function vote(Proposal $proposal, bool $agrees, ?string $phone = null): TestResponse
    {
        return $this->postJson("/api/v1/community/proposals/{$proposal->id}/vote", ['agrees' => $agrees, 'phone' => $phone ?? (string) Str::uuid()]);
    }

    public function test_un_titre_confirme_par_trois_personnes_se_montre_sans_l_equipe(): void
    {
        $topic = $this->entry(ContentType::Topic, 'travail');
        $title = fn (): string => $this->getJson('/api/v1/topics/travail?language=ddn')->json('title');
        $me = (string) Str::uuid();
        $this->propose($topic->id, 'title', 'Travail', 'Goyo', $me)->assertNoContent();
        $proposal = Proposal::query()->sole();
        $this->vote($proposal, true, $me)->assertNoContent();
        $this->assertSame(1, $proposal->refresh()->confirmations, 'Un téléphone ne compte qu\'une fois.');
        // La même proposition, écrite par quelqu'un d'autre, vaut un accord
        $this->propose($topic->id, 'title', 'Travail', 'Goyo')->assertNoContent();
        $this->assertSame('Travail', $title());
        $this->vote($proposal, true)->assertNoContent();
        $this->assertSame('Goyo', $title());
        $this->assertSame('shown', $proposal->refresh()->status->value);

        $this->signIn();
        $this->postJson("/api/v1/admin/proposals/{$proposal->id}", ['accept' => false])->assertNoContent();
        $this->assertSame('Travail', $title(), 'Refusée par l\'équipe, elle quitte le site.');
        $this->postJson("/api/v1/admin/proposals/{$proposal->id}", ['accept' => true])->assertUnprocessable();
    }

    public function test_les_secours_et_les_droits_attendent_toujours_l_equipe(): void
    {
        $police = $this->entry(ContentType::EmergencyNumber, '117');
        $this->propose($police->id, 'label', 'Police', 'Polisi')->assertNoContent();
        $proposal = Proposal::query()->sole();
        foreach (range(1, 6) as $ignored) {
            $this->vote($proposal, true)->assertNoContent();
        }
        $label = fn (): string => collect($this->getJson('/api/v1/site?language=ddn')->json('emergency.numbers'))->firstWhere('number', '117')['label'];
        $this->assertSame('Police', $label());

        $this->signIn();
        $this->assertContract('Proposal', $this->getJson('/api/v1/admin/proposals'), list: true);
        $this->getJson('/api/v1/admin/overview')->assertJsonPath('proposals', 1);
        $this->postJson("/api/v1/admin/proposals/{$proposal->id}", ['accept' => true, 'text' => 'Polisi gari'])->assertNoContent();
        $this->assertSame('Polisi gari', $label());
        $this->assertSame('Polisi gari', $proposal->refresh()->text);
    }

    public function test_un_chiffre_glisse_dans_un_titre_attend_l_equipe(): void
    {
        $topic = $this->entry(ContentType::Topic, 'travail');
        $this->propose($topic->id, 'title', 'Travail', 'Appelle le 99')->assertNoContent();
        $proposal = Proposal::query()->sole();
        foreach (range(1, 4) as $ignored) {
            $this->vote($proposal, true)->assertNoContent();
        }
        $this->assertSame('new', $proposal->refresh()->status->value);
    }

    public function test_un_numero_ne_se_propose_pas_comme_une_traduction(): void
    {
        $police = $this->entry(ContentType::EmergencyNumber, '117');
        $this->propose($police->id, 'number', '117', '999')->assertUnprocessable();
    }

    public function test_les_contre_empechent_de_montrer_et_un_reglage_garde_tout_pour_l_equipe(): void
    {
        $topic = $this->entry(ContentType::Topic, 'travail');
        $this->propose($topic->id, 'title', 'Travail', 'Mauvais')->assertNoContent();
        $proposal = Proposal::query()->sole();
        $this->vote($proposal, false);
        $this->vote($proposal, true);
        $this->vote($proposal, true);
        $this->assertSame('new', $proposal->refresh()->status->value);

        $settings = $this->entry(ContentType::Settings, 'settings');
        $settings->update(['data' => [...$settings->data, 'communityShows' => false]]);
        $this->vote($proposal, true);
        $this->assertSame('new', $proposal->refresh()->status->value);

        $settings->update(['data' => [...$settings->data, 'communityOpen' => false]]);
        $this->vote($proposal, true)->assertForbidden();
    }

    public function test_ce_qui_ne_va_pas_est_refuse(): void
    {
        $tip = $this->entry(ContentType::Tip, 'orage');
        $this->propose($tip->id, 'title', 'Ancien texte', 'Essai')->assertUnprocessable();
        $this->propose($tip->id, 'title', 'L\'orage arrive', 'Va sur https://exemple.com')->assertUnprocessable();
        $this->propose($tip->id, 'title', 'L\'orage arrive', 'Essai', 'pas-un-numero')->assertUnprocessable();
        $this->postJson('/api/v1/community/translations', ['entryId' => $tip->id, 'language' => 'fr', 'path' => 'title', 'source' => 'L\'orage arrive', 'text' => 'x', 'phone' => (string) Str::uuid()])->assertUnprocessable();
        foreach (range(1, 5) as $number) {
            $this->propose($tip->id, 'title', 'L\'orage arrive', "Essai {$number}")->assertNoContent();
        }
        $this->propose($tip->id, 'title', 'L\'orage arrive', 'Essai 6')->assertUnprocessable();
    }

    public function test_une_erreur_signalee_arrive_a_qui_ecrit_les_contenus(): void
    {
        $report = fn (string $text) => $this->postJson('/api/v1/community/corrections', ['page' => '/citoyen/travail/salaire-impaye', 'reason' => 'mistake', 'text' => $text, 'phone' => (string) Str::uuid()]);
        $report('')->assertNoContent();
        $report('')->assertNoContent();
        $this->assertSame(2, Proposal::query()->sole()->confirmations);
        $this->postJson('/api/v1/community/corrections', ['page' => 'https://exemple.com', 'reason' => 'mistake', 'phone' => (string) Str::uuid()])->assertUnprocessable();

        $proposal = Proposal::query()->sole();
        $this->vote($proposal, true)->assertNotFound();
        $this->signIn(Permission::Translate);
        $this->assertSame([], $this->getJson('/api/v1/admin/proposals')->json());
        $this->postJson("/api/v1/admin/proposals/{$proposal->id}", ['accept' => true])->assertForbidden();
        $this->signIn(Permission::Edit);
        $this->getJson('/api/v1/admin/proposals')->assertJsonPath('0.entry.type', 'guide');
        $this->postJson("/api/v1/admin/proposals/{$proposal->id}", ['accept' => true])->assertNoContent();
    }

    public function test_la_liste_a_traduire_montre_d_abord_ce_qui_attend_un_avis(): void
    {
        $tip = $this->entry(ContentType::Tip, 'orage');
        $this->propose($tip->id, 'title', 'L\'orage arrive', 'Beene')->assertNoContent();
        $answer = $this->getJson('/api/v1/community/texts?language=ddn');
        $this->assertContract('TextsToHelp', $answer);
        $answer->assertJsonPath('texts.0.source', 'L\'orage arrive')->assertJsonPath('texts.0.proposals.0.text', 'Beene');
        $this->assertNotSame($answer->json('texts.1'), $this->getJson('/api/v1/community/texts?language=ddn&skip=5')->json('texts.0'));
        $this->getJson('/api/v1/community/texts?language=fr')->assertJsonPath('total', 0);
    }
}
