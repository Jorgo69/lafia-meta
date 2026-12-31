<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Numéro du contenu visible. Il avance à chaque changement : les copies gardées (serveur, téléphones) savent alors qu'elles sont vieilles.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use Illuminate\Database\ConnectionInterface;
use Illuminate\Support\Carbon;

final readonly class ContentVersion
{
    private const int ROW = 1;

    public function __construct(private ConnectionInterface $database) {}

    /** À appeler dans la même transaction que le changement. */
    public function advance(): void
    {
        $this->database->table('content_versions')->insertOrIgnore(['id' => self::ROW, 'number' => 0, 'day' => Carbon::now()->toDateString()]);
        $this->database->table('content_versions')->where('id', self::ROW)->increment('number', 1, ['day' => Carbon::now()->toDateString()]);
    }

    /** @return array{number: int, day: string} */
    public function current(): array
    {
        $row = $this->database->table('content_versions')->find(self::ROW);

        return ['number' => (int) ($row->number ?? 0), 'day' => (string) ($row->day ?? Carbon::now()->toDateString())];
    }
}
