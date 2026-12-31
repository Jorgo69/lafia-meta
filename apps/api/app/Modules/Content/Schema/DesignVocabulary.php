<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Noms permis par le design system (icônes, images, couleurs), lus dans contract/design.json que le front fabrique.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use RuntimeException;

final class DesignVocabulary
{
    /** @var array{icons: list<string>, illustrations: list<string>, tints: list<string>, notes: list<string>, colors: list<string>}|null */
    private ?array $names = null;

    /**
     * @param  'icons'|'illustrations'|'tints'|'notes'|'colors'  $family
     * @return list<string>
     */
    public function names(string $family): array
    {
        $this->names ??= json_decode((string) file_get_contents(base_path('contract/design.json')), true, flags: JSON_THROW_ON_ERROR);

        return $this->names[$family] ?? throw new RuntimeException("Famille inconnue : {$family}");
    }
}
