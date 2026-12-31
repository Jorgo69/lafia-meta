<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Traduire depuis l'admin.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Content\Enums\ContentType;
use Tests\TestCase;

final class TextTest extends TestCase
{
    public function test_un_texte_passe_de_manquant_a_valide_puis_a_revoir(): void
    {
        $this->signIn();
        $list = fn (string $status): array => $this->getJson("/api/v1/admin/texts?language=ddn&type=tip&status={$status}")->json();
        $this->assertContract('TextToTranslate', $this->getJson('/api/v1/admin/texts?language=ddn&type=guide'), list: true);
        $text = $list('missing')[0];
        $save = fn (string $value, bool $validated, ?string $source = null) => $this->putJson("/api/v1/admin/texts/{$text['entryId']}", ['language' => 'ddn', 'path' => $text['path'], 'source' => $source ?? $text['source'], 'text' => $value, 'validated' => $validated]);
        $save('Essai', false)->assertNoContent();
        $this->assertSame('Essai', $list('draft')[0]['text']);
        $save('Essai', true)->assertNoContent();
        $this->assertCount(1, $list('valid'));

        $entry = $this->entry(ContentType::Tip, 'dix-chiffres');
        $this->putJson("/api/v1/admin/entries/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => [...$entry->data, 'title' => 'Autre titre']])->assertOk();
        $this->postJson("/api/v1/admin/entries/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertOk();
        $this->assertCount(1, $list('stale'));
        $save('Essai', true)->assertUnprocessable();
        $save('', false, 'Autre titre')->assertNoContent();
        $this->assertSame([], $list('stale'));
    }

    public function test_le_francais_et_une_langue_inconnue_ne_se_traduisent_pas(): void
    {
        $this->signIn();
        $id = $this->entry(ContentType::Tip, 'orage')->id;
        foreach (['fr', 'xx'] as $language) {
            $this->putJson("/api/v1/admin/texts/{$id}", ['language' => $language, 'path' => 'title', 'source' => 'x', 'text' => 'a', 'validated' => true])->assertUnprocessable();
        }
    }

    public function test_les_mots_entre_accolades_restent(): void
    {
        $this->signIn();
        $entry = $this->entry(ContentType::Texts, 'texts');
        $this->putJson("/api/v1/admin/entries/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => ['site' => ['results' => 'des réponses']]])->assertJsonValidationErrors('site.results');
        $this->putJson("/api/v1/admin/entries/{$entry->id}", ['edition' => $this->edition($entry->id), 'data' => ['site' => ['results' => '{count} réponses trouvées'], 'components' => []]])->assertOk();
        $this->postJson("/api/v1/admin/entries/{$entry->id}/publish", ['edition' => $this->edition($entry->id)])->assertOk();
        $this->assertSame('{count} réponses trouvées', $this->getJson('/api/v1/site')->json('texts.site.results'));
        $this->putJson("/api/v1/admin/texts/{$entry->id}", ['language' => 'ddn', 'path' => 'site.results', 'source' => '{count} réponses trouvées', 'text' => 'sans nombre', 'validated' => true])->assertUnprocessable();
    }

    public function test_les_boutons_du_site_se_traduisent_aussi(): void
    {
        $this->signIn();
        $found = collect($this->getJson('/api/v1/admin/texts?language=ddn&type=texts')->assertOk()->json());
        $this->assertSame('Rechercher', $found->firstWhere('path', 'site.searchTitle')['source']);
        $this->assertNull($found->firstWhere('path', 'site.exitTo'), 'une adresse ne se traduit pas');
        $entry = $this->entry(ContentType::Texts, 'texts');
        $this->putJson("/api/v1/admin/texts/{$entry->id}", ['language' => 'ddn', 'path' => 'components.back', 'source' => $found->firstWhere('path', 'components.back')['source'], 'text' => 'Essai', 'validated' => true])->assertNoContent();
        $this->getJson('/api/v1/site?language=ddn')->assertJsonPath('texts.components.back', 'Essai')->assertJsonPath('texts.components.retry', 'Réessayer');
        $this->getJson('/api/v1/site')->assertJsonMissingPath('texts.components.back');
    }
}
