<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Fabrique l'adresse d'un élément. Elle ne change plus ensuite : un lien partagé doit rester bon.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\Definition;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Support\Str;

final class SlugMaker
{
    private const int MAX_LENGTH = 80;

    /**
     * @param  array<string, mixed>  $data
     *
     * @throws RuleBroken si le nom est vide
     */
    public function make(Definition $definition, array $data): string
    {
        $base = match ($definition->type) {
            // Le numéro et le code de langue sont eux-mêmes les repères
            ContentType::EmergencyNumber => (string) $data['number'],
            ContentType::Pharmacy => Str::slug("{$data['commune']} {$data['name']}"),
            ContentType::UssdCode => Str::slug("{$data['network']} {$data['label']}"),
            default => Str::slug((string) $data[$definition->fields[0]->name]),
        };
        $base = trim(Str::limit($base, self::MAX_LENGTH, ''), '-');
        if ($base === '') {
            throw new RuleBroken('Donne d\'abord un nom.', [$definition->fields[0]->name => 'Remplis ce champ.']);
        }

        // Deux pharmacies peuvent porter le même nom : la suivante reçoit un numéro
        for ($slug = $base, $next = 2; Entry::query()->where('type', $definition->type)->where('slug', $slug)->exists(); $next++) {
            $slug = "{$base}-{$next}";
        }

        return $slug;
    }
}
