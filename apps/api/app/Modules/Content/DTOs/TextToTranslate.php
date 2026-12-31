<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un texte, sa traduction et où elle en est.
 */

declare(strict_types=1);

namespace App\Modules\Content\DTOs;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;

final readonly class TextToTranslate
{
    public function __construct(
        public string $entryId,
        public ContentType $type,
        public string $path,
        /** Où se trouve ce texte (« Accueil, Grand titre »). */
        public string $label,
        public string $source,
        public string $text,
        public TextStatus $status,
    ) {}
}
