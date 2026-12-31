<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Commencer un nouvel élément, en brouillon.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Modules\Content\Enums\ContentType;
use App\Shared\Bus\Command;

final readonly class CreateEntry implements Command
{
    /** @param array<string, mixed> $data */
    public function __construct(public ContentType $type, public array $data, public string $userId) {}
}
