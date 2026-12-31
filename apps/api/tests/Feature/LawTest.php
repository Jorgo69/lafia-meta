<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Veille des lois : lire la page officielle, ne rien publier sans une personne.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Laws\Models\LawAlert;
use App\Modules\Laws\Services\OfficialLawList;
use Illuminate\Support\Facades\Http;
use RuntimeException;
use Tests\TestCase;

final class LawTest extends TestCase
{
    private function page(): string
    {
        return (string) file_get_contents(base_path('tests/Fixtures/lois-sgg.html'));
    }

    public function test_lire_la_vraie_page(): void
    {
        $laws = $this->app->make(OfficialLawList::class)->read($this->page(), 'https://sgg.gouv.bj/documentheque/lois/');
        $this->assertSame(['reference' => 'Loi n° 2026-18 du 10 novembre 2026', 'title' => 'Portant code de la route en République du Bénin.', 'url' => 'https://sgg.gouv.bj/doc/loi-2026-18/'], collect($laws)->firstWhere('url', 'https://sgg.gouv.bj/doc/loi-2026-18/'));
        $this->assertStringContainsString('du 8 décembre 2026', $laws[0]['reference']);
    }

    public function test_une_page_changee_se_dit(): void
    {
        Http::fake(['*' => Http::response('<html><body>Maintenance</body></html>')]);
        $this->expectException(RuntimeException::class);
        $this->artisan('lafia:watch-laws');
    }

    public function test_reperer_puis_decider(): void
    {
        $this->signIn();
        Http::fake(['*' => Http::response($this->page())]);
        $this->artisan('lafia:watch-laws')->assertSuccessful();
        $found = LawAlert::query()->count();
        $this->assertDatabaseMissing('law_alerts', ['url' => 'https://sgg.gouv.bj/doc/loi-2026-18/']);
        $this->artisan('lafia:watch-laws')->assertSuccessful();
        $this->assertSame($found, LawAlert::query()->count(), 'La même loi ne se propose qu\'une fois.');

        $this->assertContract('LawAlert', $this->getJson('/api/v1/admin/laws'), list: true);
        $alert = LawAlert::query()->firstOrFail();
        $before = count($this->getJson('/api/v1/citizen')->json('laws'));
        $this->postJson("/api/v1/admin/laws/{$alert->id}", ['keep' => true])->assertOk()->assertJsonPath('entry.status', 'draft');
        $this->assertCount($before, $this->getJson('/api/v1/citizen')->json('laws'));
        $this->postJson("/api/v1/admin/laws/{$alert->id}", ['keep' => false])->assertUnprocessable();
    }
}
