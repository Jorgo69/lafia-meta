<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrire la traduction d'un texte, et peut-être la valider.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

/** `validated` : relue, donc montrée. `shown` : montrée sans relecture, et le site le dit. */
final readonly class SaveTranslation implements Command
{
    public function __construct(public string $entryId, public string $language, public string $path, public string $source, public string $text, public bool $validated, public ?string $userId, public bool $shown = false) {}
}
