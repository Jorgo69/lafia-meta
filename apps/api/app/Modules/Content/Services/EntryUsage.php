<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Dit si un élément sert encore ailleurs : retirer un réseau ne doit pas laisser ses codes sans réseau.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Enums\FieldKind;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;

final readonly class EntryUsage
{
    public function __construct(private ContentSchema $schema) {}

    /** @return string|null nom du premier élément qui s'en sert */
    public function firstUser(Entry $entry): ?string
    {
        foreach ($this->schema->all() as $definition) {
            foreach ($definition->fields as $field) {
                if ($field->of !== $entry->type) {
                    continue;
                }
                $user = Entry::query()->where('type', $definition->type)->where('archived', false)->get()
                    ->first(fn (Entry $other): bool => $this->points($other->data, $field->name, $entry->slug, $field->kind) || $this->points($other->draft, $field->name, $entry->slug, $field->kind));
                if ($user !== null) {
                    return (string) ($user->working()[$definition->fields[0]->name] ?? $user->slug);
                }
            }
        }

        return null;
    }

    /** @param array<string, mixed>|null $data */
    private function points(?array $data, string $name, string $slug, FieldKind $kind): bool
    {
        $value = $data[$name] ?? null;

        return $kind === FieldKind::References ? in_array($slug, (array) $value, true) : $value === $slug;
    }
}
