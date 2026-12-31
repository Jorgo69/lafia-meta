<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrire, publier, confirmer, retirer un élément depuis l'admin.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Team\Enums\Permission;
use Tests\TestCase;

final class EntryTest extends TestCase
{
    private const string URL = '/api/v1/admin/entries';

    private const array PHARMACY = ['name' => 'Pharmacie du Test', 'commune' => 'Cotonou', 'area' => '', 'phones' => ['01 97 00 00 00']];

    public function test_les_reponses_respectent_le_contrat(): void
    {
        $this->signIn();
        $this->assertContract('EntryRow', $this->getJson(self::URL.'?type=guide'), list: true);
        $this->assertContract('Entry', $this->getJson(self::URL.'/'.$this->entry(ContentType::Guide, 'louer')->id));
        $this->assertContract('Schema', $this->getJson('/api/v1/admin/schema'));
        $this->assertContract('Overview', $this->getJson('/api/v1/admin/overview'));
    }

    public function test_du_brouillon_au_site(): void
    {
        $this->signIn();
        $id = $this->postJson(self::URL, ['type' => 'pharmacy', 'data' => self::PHARMACY])->assertSuccessful()->assertJsonPath('status', 'draft')->json('id');
        $names = fn (): array => array_column($this->getJson('/api/v1/pharmacies')->json('pharmacies'), 'name');
        $this->assertNotContains('Pharmacie du Test', $names());

        $this->postJson(self::URL."/{$id}/publish", ['edition' => $this->edition($id)])->assertOk()->assertJsonPath('status', 'published');
        $this->assertContains('Pharmacie du Test', $names());

        $this->postJson(self::URL."/{$id}/archive", ['edition' => $this->edition($id), 'archived' => true])->assertOk()->assertJsonPath('status', 'archived');
        $this->assertNotContains('Pharmacie du Test', $names());
        $this->deleteJson(self::URL."/{$id}", ['edition' => $this->edition($id)])->assertUnprocessable();
    }

    public function test_confirmer_retire_la_mention_et_changer_la_remet(): void
    {
        $this->signIn();
        $entry = $this->entry(ContentType::EmergencyNumber, '118');
        $day = fn (): string => $this->getJson('/api/v1/site')->json('emergency.numbers.0.checkedOn');
        $this->assertSame('', $day());
        $this->postJson(self::URL.'/confirm', ['editions' => [$entry->id => $this->edition($entry->id)], 'confirmed' => true])->assertOk()->assertJsonPath('count', 1);
        $this->assertSame(now()->toDateString(), $day());

        $this->putJson(self::URL."/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => [...$entry->data, 'number' => '119']])->assertOk();
        $this->postJson(self::URL.'/confirm', ['editions' => [$entry->id => $this->edition($entry->id)], 'confirmed' => true])->assertUnprocessable();
        $this->postJson(self::URL."/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertOk();
        $this->assertSame('', $day(), 'Personne n\'a encore vérifié le nouveau numéro.');
    }

    public function test_publier_dit_quel_champ_corriger(): void
    {
        $this->signIn();
        $entry = $this->entry(ContentType::Guide, 'garde-a-vue');
        $law = ['id' => 'loi', 'kind' => 'note', 'note' => 'law', 'title' => '', 'text' => 'Article 1.'];
        $this->putJson(self::URL."/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => [...$entry->data, 'title' => '', 'blocks' => [$law]]])->assertOk();
        $this->postJson(self::URL."/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertUnprocessable()->assertJsonPath('errors.title', 'Remplis ce champ.')->assertJsonPath('errors.blocks', 'Cette fiche cite la loi : ajoute un bloc Source.');
    }

    public function test_une_valeur_dangereuse_ou_inconnue_est_refusee(): void
    {
        $this->signIn();
        $law = $this->entry(ContentType::Law, 'loi-2026-18');
        foreach (['javascript:alert(1)', 'http://exemple.bj', 'pas une adresse'] as $to) {
            $this->putJson(self::URL."/{$law->id}", ['edition' => $this->edition($law->id), 'data' => [...$law->data, 'to' => $to]])->assertUnprocessable();
        }
        $topic = $this->entry(ContentType::Topic, 'travail');
        $this->putJson(self::URL."/{$topic->id}", ['edition' => $this->edition($topic->id), 'data' => [...$topic->data, 'tint' => 'rose']])->assertUnprocessable();
        // Un champ inconnu est oublié sans bruit
        $this->putJson(self::URL."/{$topic->id}", ['edition' => $this->edition($topic->id), 'data' => [...$topic->data, 'pirate' => 'x', 'title' => 'Le travail']])->assertOk()->assertJsonMissingPath('data.pirate');
    }

    public function test_un_element_utilise_ne_se_retire_pas(): void
    {
        $this->signIn();
        $this->postJson(self::URL."/{$this->entry(ContentType::Network, 'mtn')->id}/archive", ['edition' => $this->entry(ContentType::Network, 'mtn')->edition(), 'archived' => true])->assertUnprocessable();
        $this->postJson(self::URL."/{$this->entry(ContentType::Home, 'home')->id}/archive", ['edition' => $this->entry(ContentType::Home, 'home')->edition(), 'archived' => true])->assertUnprocessable();
    }

    public function test_l_ordre_change_sur_le_site(): void
    {
        $this->signIn();
        $ids = array_reverse(array_column($this->getJson(self::URL.'?type=topic')->json(), 'id'));
        $this->postJson(self::URL.'/order', ['type' => 'topic', 'ids' => $ids])->assertNoContent();
        $this->assertSame('/citoyen/accident-sante', $this->getJson('/api/v1/citizen')->json('topics.0.to'));
        $this->postJson(self::URL.'/order', ['type' => 'topic', 'ids' => array_slice($ids, 1)])->assertUnprocessable();
    }

    public function test_la_recherche_ignore_accents_et_espaces(): void
    {
        $this->signIn();
        $this->assertSame('Pobè', $this->getJson(self::URL.'?type=fire-station&search=pobe')->json('0.data.name'));
        $this->assertNotEmpty($this->getJson(self::URL.'?type=fire-station&search=0145100202')->json());
    }

    public function test_chaque_role_garde_sa_place(): void
    {
        $entry = $this->entry(ContentType::EmergencyNumber, '118');
        $menu = $this->entry(ContentType::Settings, 'settings');
        $this->getJson(self::URL.'?type=guide')->assertUnauthorized();

        $this->signIn(Permission::Edit);
        $this->putJson(self::URL."/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => [...$entry->data, 'hint' => 'Feu']])->assertOk();
        $this->postJson(self::URL."/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertForbidden();
        $this->postJson(self::URL.'/confirm', ['editions' => [$entry->id => $this->edition($entry->id)], 'confirmed' => true])->assertForbidden();
        $this->putJson(self::URL."/{$menu->id}", ['edition' => $this->edition($menu->id), 'data' => $menu->data])->assertForbidden();
        $this->getJson('/api/v1/admin/team')->assertForbidden();

        $this->signIn(Permission::Translate);
        $this->putJson(self::URL."/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => $entry->data])->assertForbidden();
    }

    public function test_l_import_ne_touche_pas_au_travail_de_l_equipe(): void
    {
        $entry = $this->entry(ContentType::Tip, 'orage');
        $entry->update(['data' => [...$entry->data, 'title' => 'Changé par l\'équipe']]);
        $this->artisan('lafia:import')->assertSuccessful();
        $this->assertSame('Changé par l\'équipe', $this->entry(ContentType::Tip, 'orage')->data['title']);
    }

    public function test_deux_personnes_ne_s_ecrasent_pas(): void
    {
        $this->signIn();
        $entry = $this->entry(ContentType::EmergencyNumber, '118');
        $seen = $entry->edition();
        $this->putJson(self::URL."/{$entry->id}", ['edition' => $seen, 'data' => [...$entry->data, 'hint' => 'Feu']])->assertOk();
        // La seconde personne a encore l'ancienne page
        $this->putJson(self::URL."/{$entry->id}", ['edition' => $seen, 'data' => [...$entry->data, 'hint' => 'Fumée']])->assertUnprocessable();
        $this->postJson(self::URL."/{$entry->id}/publish", ['edition' => $seen])->assertUnprocessable();
        $this->assertSame('Feu', $entry->fresh()->draft['hint']);

        $this->postJson(self::URL."/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertOk();
        $this->postJson(self::URL.'/confirm', ['editions' => [$entry->id => $seen], 'confirmed' => true])->assertUnprocessable();
        $this->assertNull($entry->fresh()->checked_on, 'On ne confirme pas une version qu\'on n\'a pas lue.');
    }

    public function test_rien_ne_sort_sans_ce_dont_il_depend(): void
    {
        $this->signIn();
        $topic = $this->postJson(self::URL, ['type' => 'topic', 'data' => [...$this->entry(ContentType::Topic, 'travail')->data, 'title' => 'Pas encore là']])->assertSuccessful()->json();
        $guide = $this->entry(ContentType::Guide, 'louer');
        $this->putJson(self::URL."/{$guide->id}", ['edition' => $guide->edition(), 'data' => [...$guide->data, 'topic' => $topic['slug']]])->assertOk();
        $this->postJson(self::URL."/{$guide->id}/publish", ['edition' => $this->edition($guide->id)])->assertUnprocessable()->assertJsonValidationErrors('topic');

        // Même déjà en base, une fiche sans rubrique n'est pas promise aux téléphones
        $guide->fresh()->update(['data' => [...$guide->data, 'topic' => $topic['slug']], 'draft' => null, 'archived' => true]);
        $this->postJson(self::URL."/{$guide->id}/archive", ['edition' => $this->edition($guide->id), 'archived' => false])->assertUnprocessable();
        $guide->fresh()->update(['archived' => false]);
        $this->app->make(ContentVersion::class)->advance();
        $paths = $this->getJson('/api/v1/offline')->json('paths');
        $this->assertNotContains('guides/louer', $paths);
        foreach ($paths as $path) {
            $this->getJson("/api/v1/{$path}")->assertOk();
        }
    }

    public function test_la_langue_d_origine_reste_en_tete(): void
    {
        $this->signIn();
        $french = $this->entry(ContentType::Language, 'fr');
        $ids = array_column($this->getJson(self::URL.'?type=language')->json(), 'id');
        $this->postJson(self::URL.'/order', ['type' => 'language', 'ids' => array_reverse($ids)])->assertUnprocessable();
        $this->postJson(self::URL."/{$french->id}/archive", ['edition' => $french->edition(), 'archived' => true])->assertUnprocessable();
    }
}
