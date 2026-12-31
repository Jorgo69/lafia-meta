<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu public : forme du contrat, traductions, mémoire, adresses inconnues.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Content\Commands\PublishEntry;
use App\Modules\Content\Commands\SaveDraft;
use App\Modules\Content\Commands\SaveTranslation;
use App\Modules\Content\Enums\ContentType;
use App\Shared\Bus\Bus;
use Tests\TestCase;

final class SiteTest extends TestCase
{
    public function test_chaque_contenu_respecte_le_contrat(): void
    {
        foreach (['site' => 'Site', 'home' => 'HomeContent', 'citizen' => 'CitizenContent', 'ussd' => 'UssdContent', 'pharmacies' => 'PharmaciesContent', 'tips' => 'TipsContent', 'more' => 'MoreContent', 'offline' => 'OfflineContent'] as $path => $name) {
            $this->assertContract($name, $this->getJson("/api/v1/{$path}"));
        }
        $this->assertContract('SearchEntry', $this->getJson('/api/v1/search'), list: true);
        foreach ($this->getJson('/api/v1/offline')->json('paths') as $path) {
            $name = ['topics' => 'TopicContent', 'guides' => 'Guide', 'pages' => 'PageContent'][strtok($path, '/')] ?? null;
            if ($name !== null) {
                $this->assertContract($name, $this->getJson("/api/v1/{$path}"));
            }
        }
    }

    public function test_une_adresse_inconnue_rend_404(): void
    {
        foreach (['rien', 'guides/rien', 'topics/rien', 'pages/rien', 'admin/rien'] as $path) {
            $this->getJson("/api/v1/{$path}")->assertNotFound();
        }
    }

    public function test_les_vingt_fiches_sont_la(): void
    {
        $guides = array_filter($this->getJson('/api/v1/offline')->json('paths'), fn (string $path): bool => str_starts_with($path, 'guides/'));
        $this->assertCount(20, $guides);
    }

    public function test_une_publication_se_voit_tout_de_suite_et_change_la_version(): void
    {
        $before = $this->getJson('/api/v1/offline')->json('version');
        $this->assertSame('Pompiers', $this->getJson('/api/v1/site')->json('emergency.numbers.0.label'));
        $entry = $this->entry(ContentType::EmergencyNumber, '118');
        $bus = $this->app->make(Bus::class);
        $bus->run(new SaveDraft($entry->id, $this->edition($entry->id), [...$entry->data, 'label' => 'Sapeurs-pompiers']));
        // Un brouillon ne se voit pas
        $this->assertSame('Pompiers', $this->getJson('/api/v1/site')->json('emergency.numbers.0.label'));
        $bus->run(new PublishEntry($entry->id, $this->edition($entry->id), null));
        $this->assertSame('Sapeurs-pompiers', $this->getJson('/api/v1/site')->json('emergency.numbers.0.label'));
        $this->assertNotSame($before, $this->getJson('/api/v1/offline')->json('version'));
    }

    public function test_une_traduction_validee_se_lit_puis_disparait_si_l_original_change(): void
    {
        $user = $this->signIn();
        $bus = $this->app->make(Bus::class);
        $entry = $this->entry(ContentType::Tip, 'orage');
        $text = fn (): string => collect($this->getJson('/api/v1/tips?language=fon')->json('tips'))->firstWhere('id', 'orage')['title'];

        $bus->run(new SaveTranslation($entry->id, 'fon', 'title', 'L\'orage arrive', 'Jɔhɔn ɖaxó', false, $user->id));
        $this->assertSame('L\'orage arrive', $text(), 'Une traduction pas encore validée ne se montre pas.');
        $bus->run(new SaveTranslation($entry->id, 'fon', 'title', 'L\'orage arrive', 'Jɔhɔn ɖaxó', true, $user->id));
        $this->assertSame('Jɔhɔn ɖaxó', $text());
        $this->assertSame('fr', $this->getJson('/api/v1/site?language=fon')->json('language'));

        $bus->run(new SaveDraft($entry->id, $this->edition($entry->id), [...$entry->data, 'title' => 'Un gros orage arrive']));
        $bus->run(new PublishEntry($entry->id, $this->edition($entry->id), $user->id));
        $this->assertSame('Un gros orage arrive', $text(), 'Une vieille traduction serait fausse : le français revient.');
    }

    public function test_une_reponse_deja_lue_ne_se_retelecharge_pas(): void
    {
        $tag = $this->get('/api/v1/home')->headers->get('ETag');
        $this->get('/api/v1/home', ['If-None-Match' => $tag])->assertStatus(304);
    }
}
