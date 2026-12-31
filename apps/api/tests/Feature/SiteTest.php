<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu public : forme du contrat, traductions, mémoire, adresses inconnues.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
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

    public function test_une_traduction_se_montre_avant_relecture_avec_le_francais_a_cote(): void
    {
        $user = $this->signIn();
        $bus = $this->app->make(Bus::class);
        $entry = $this->entry(ContentType::Tip, 'orage');
        $tip = fn (): array => collect($this->getJson('/api/v1/tips?language=ddn')->json('tips'))->firstWhere('id', 'orage');
        $save = fn (string $text, bool $validated, bool $shown = false) => $bus->run(new SaveTranslation($entry->id, 'ddn', 'title', 'L\'orage arrive', $text, $validated, $user->id, $shown));

        $save('Beene', false);
        $this->assertSame('L\'orage arrive', $tip()['title'], 'Une phrase en train de s\'écrire ne sort pas.');
        $this->assertSame('fr', $this->getJson('/api/v1/site?language=ddn')->json('language'));

        $save('Beene hari', false, true);
        $this->assertSame('Beene hari', $tip()['title']);
        $this->assertSame('L\'orage arrive', $tip()['original']['title']);
        $site = $this->getJson('/api/v1/site?language=ddn')->json();
        $this->assertSame('ddn', $site['language']);
        $this->assertSame(['progress' => 1, 'reviewed' => false], array_intersect_key(collect($site['languages'])->firstWhere('value', 'ddn'), ['progress' => 1, 'reviewed' => 1]));

        $save('Autre essai', false);
        $this->assertSame('Beene hari', $tip()['title'], 'Réécrire ne retire pas ce que les gens lisent.');

        $save('Beene hari bi', true);
        $this->assertSame('Beene hari bi', $tip()['title']);
        $this->assertArrayNotHasKey('original', $tip(), 'Relue : plus besoin du français.');

        $bus->run(new SaveDraft($entry->id, $this->edition($entry->id), [...$entry->data, 'title' => 'Un gros orage arrive']));
        $bus->run(new PublishEntry($entry->id, $this->edition($entry->id), $user->id));
        $this->assertSame('Un gros orage arrive', $tip()['title'], 'Une vieille traduction serait fausse : le français revient.');
    }

    public function test_les_sept_langues_sont_proposees_l_anglais_et_l_arabe_en_entier(): void
    {
        $languages = collect($this->getJson('/api/v1/site')->json('languages'))->keyBy('value');
        $this->assertSame(['fr', 'fon', 'en', 'ar', 'yo', 'ddn', 'bba'], $languages->keys()->all());
        foreach (['en', 'ar'] as $code) {
            $this->assertSame(100, $languages[$code]['progress'], "Il manque des textes en {$code}.");
            $this->assertFalse($languages[$code]['reviewed']);
        }
        $this->assertTrue($languages['ar']['rightToLeft']);
        $this->assertSame(0, $languages['bba']['progress']);
        $this->assertGreaterThan(0, $languages['fon']['progress']);
    }

    public function test_chaque_page_traduite_respecte_le_contrat(): void
    {
        $this->assertContract('Site', $this->getJson('/api/v1/site?language=ar'));
        $this->assertContract('TipsContent', $this->getJson('/api/v1/tips?language=ar'));
        $this->assertContract('PageContent', $this->getJson('/api/v1/pages/vie-privee?language=en'));
        $guide = $this->getJson('/api/v1/guides/salaire-impaye?language=ar');
        $this->assertContract('Guide', $guide);
        $this->assertSame(count($guide->json('blocks')), count($guide->json('original')));
        $this->assertSame([], $this->getJson('/api/v1/guides/salaire-impaye')->json('original'));
    }

    public function test_une_reponse_deja_lue_ne_se_retelecharge_pas(): void
    {
        $tag = $this->get('/api/v1/home')->headers->get('ETag');
        $this->get('/api/v1/home', ['If-None-Match' => $tag])->assertStatus(304);
    }
}
