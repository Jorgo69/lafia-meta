<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Sauvegarde : une copie qui se rouvre, et pas plus que le nombre voulu.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Content\Models\Entry;
use Illuminate\Support\Facades\File;
use PDO;
use Tests\TestCase;

final class BackupTest extends TestCase
{
    private string $folder;

    protected function setUp(): void
    {
        parent::setUp();
        $this->folder = sys_get_temp_dir().'/lafia-copies-'.uniqid();
        config(['lafia.backup' => ['path' => $this->folder, 'keep' => 2]]);
        // SQLite refuse de copier pendant la transaction qui entoure chaque test
        $this->app['db']->rollBack();
    }

    protected function tearDown(): void
    {
        File::deleteDirectory($this->folder);
        parent::tearDown();
    }

    public function test_copier_puis_ne_garder_que_les_dernieres(): void
    {
        foreach ([1, 2, 3] as $day) {
            $this->travelTo(now()->setDate(2027, 1, $day));
            $this->artisan('lafia:backup')->assertSuccessful();
        }
        $files = File::glob($this->folder.'/*.sqlite');
        $this->assertCount(2, $files);
        $this->assertStringContainsString('2027-01-03', $files[1]);
        $copied = (int) (new PDO('sqlite:'.$files[1]))->query('select count(*) from '.(new Entry)->getTable())->fetchColumn();
        $this->assertGreaterThan(0, $copied);
        $this->assertSame(Entry::query()->count(), $copied);
    }
}
