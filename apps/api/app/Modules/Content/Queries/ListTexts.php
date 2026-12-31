<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Textes à traduire dans une langue, avec leur état.
 */

declare(strict_types=1);

namespace App\Modules\Content\Queries;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;
use App\Shared\Bus\Query;

final readonly class ListTexts implements Query
{
    public function __construct(public string $language, public ?ContentType $type = null, public ?TextStatus $status = null) {}
}
