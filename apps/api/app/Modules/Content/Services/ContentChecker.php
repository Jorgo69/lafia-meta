<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contrôle un contenu selon ses champs. Rend le contenu propre (aucune clé inconnue) et les défauts, champ par champ. Un brouillon peut être incomplet, jamais mal formé.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\DTOs\CheckedContent;
use App\Modules\Content\Enums\FieldKind as K;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\BlockDefinitions;
use App\Modules\Content\Schema\Definition;
use App\Modules\Content\Schema\DesignVocabulary;
use App\Modules\Content\Schema\Field;
use App\Modules\Content\Schema\OriginalTexts;

final class ContentChecker
{
    private const int MAX_TEXT = 300;

    private const int MAX_LONG = 5000;

    private const int MAX_ROWS = 100;

    /** @var array<string, string> */
    private array $errors = [];

    private bool $complete = true;

    public function __construct(private readonly DesignVocabulary $design, private readonly OriginalTexts $texts) {}

    /**
     * @param  array<string, mixed>  $data
     * @param  bool  $complete  vrai pour publier : les champs obligatoires doivent être remplis
     */
    public function check(Definition $definition, array $data, bool $complete): CheckedContent
    {
        $this->errors = [];
        $this->complete = $complete;
        $clean = $this->fields($definition->fields, $data, '');

        return new CheckedContent($clean, $this->errors);
    }

    /**
     * @param  list<Field>  $fields
     * @return array<string, mixed>
     */
    private function fields(array $fields, mixed $data, string $path): array
    {
        $clean = [];
        foreach ($fields as $field) {
            $clean[$field->name] = $this->field($field, is_array($data) ? ($data[$field->name] ?? null) : null, $path.$field->name);
        }

        return $clean;
    }

    /** Contrôle une valeur ; rend sa forme propre, même quand elle est refusée. */
    private function field(Field $field, mixed $value, string $path): mixed
    {
        return match ($field->kind) {
            K::Boolean => $value === true,
            K::Rows => $this->rows($field, $value, $path),
            K::Lines => $this->strings($field, $value, $path, fn (string $line): bool => true),
            K::Phones => $this->strings($field, $value, $path, $this->isPhone(...)),
            K::References => $this->strings($field, $value, $path, fn (string $slug): bool => $this->exists($field, $slug)),
            K::Blocks => $this->blocks($field, $value, $path),
            K::Map => $this->map($value, $path),
            default => $this->single($field, $value, $path),
        };
    }

    /** Une valeur écrite. */
    private function single(Field $field, mixed $value, string $path): string
    {
        $text = is_string($value) ? trim($value) : '';
        if ($value !== null && ! is_string($value)) {
            $this->errors[$path] = 'Valeur illisible.';
        }
        if ($text === '') {
            $this->need($field, $path);

            return '';
        }
        if (mb_strlen($text) > ($field->kind === K::LongText ? self::MAX_LONG : self::MAX_TEXT)) {
            $this->errors[$path] = 'C\'est trop long.';
        }
        if (! $this->fits($field, $text)) {
            $this->errors[$path] = $this->reason($field->kind);
        }

        return $text;
    }

    /** Vrai si le texte a la forme de sa nature. */
    private function fits(Field $field, string $text): bool
    {
        return match ($field->kind) {
            K::Icon => in_array($text, $this->design->names('icons'), true),
            K::Illustration => in_array($text, $this->design->names('illustrations'), true),
            K::Tint => in_array($text, $this->design->names('tints'), true),
            // Deux choix existent : la nature d'un encadré, et la couleur à changer
            K::Choice => in_array($text, $this->design->names($field->name === 'note' ? 'notes' : 'colors'), true),
            K::Color => preg_match('/^#[0-9A-Fa-f]{6}$/', $text) === 1,
            K::Path => preg_match('#^/(?!/)[\w/-]*$#', $text) === 1,
            // Jamais « javascript: » ni une adresse sans chiffrement
            K::Url => str_starts_with($text, 'https://') && filter_var($text, FILTER_VALIDATE_URL) !== false,
            K::Phone => $this->isPhone($text),
            K::Dial => preg_match('/^[*#]?[\d*#]+(code#)?$/', $text) === 1,
            K::Reference => $this->exists($field, $text),
            default => true,
        };
    }

    private function reason(K $kind): string
    {
        return match ($kind) {
            K::Url => 'L\'adresse commence par https://',
            K::Path => 'L\'adresse d\'une page commence par /',
            K::Phone, K::Phones => 'Il faut un numéro court, ou 10 chiffres en commençant par 01.',
            K::Dial => 'Seulement des chiffres, * et #.',
            K::Color => 'Une couleur s\'écrit #27347F.',
            K::Reference, K::References => $this->complete ? 'Cet élément n\'est pas sur le site : publie-le d\'abord.' : 'Cet élément n\'existe pas ou plus.',
            default => 'Choisis dans la liste.',
        };
    }

    private function isPhone(string $text): bool
    {
        return preg_match('/^(01\d{8}|\d{2,4})$/', str_replace(' ', '', $text)) === 1;
    }

    private function exists(Field $field, string $slug): bool
    {
        return Entry::query()->where('type', $field->of)->where('slug', $slug)->where('archived', false)
            // Pour publier, il doit être sur le site : sinon l'élément pointerait vers rien et disparaîtrait
            ->when($this->complete, fn ($found) => $found->whereNotNull('data'))->exists();
    }

    /**
     * @param  callable(string): bool  $fits
     * @return list<string>
     */
    private function strings(Field $field, mixed $value, string $path, callable $fits): array
    {
        $clean = [];
        foreach ($this->list($value, $path) as $index => $item) {
            $text = is_string($item) ? trim($item) : '';
            if ($text === '' && $this->complete) {
                $this->errors["{$path}.{$index}"] = 'Remplis ce champ.';
            } elseif (mb_strlen($text) > self::MAX_TEXT) {
                $this->errors["{$path}.{$index}"] = 'C\'est trop long.';
            } elseif ($text !== '' && ! $fits($text)) {
                $this->errors["{$path}.{$index}"] = $this->reason($field->kind);
            }
            $clean[] = $text;
        }
        if ($clean === []) {
            $this->need($field, $path);
        }

        return $clean;
    }

    /** @return list<array<string, mixed>> */
    private function rows(Field $field, mixed $value, string $path): array
    {
        $clean = [];
        foreach ($this->list($value, $path) as $index => $row) {
            $clean[] = $this->fields($field->fields, $row, "{$path}.{$index}.");
        }
        if ($clean === []) {
            $this->need($field, $path);
        }

        return $clean;
    }

    /** @return list<array<string, mixed>> blocs d'une fiche, avec leur repère et leur nature */
    private function blocks(Field $field, mixed $value, string $path): array
    {
        $kinds = BlockDefinitions::all();
        [$clean, $ids] = [[], []];
        foreach ($this->list($value, $path) as $index => $block) {
            $kind = is_array($block) ? ($block['kind'] ?? null) : null;
            $id = is_array($block) ? ($block['id'] ?? null) : null;
            // Le repère sert d'adresse aux traductions : il doit être simple et unique
            if (! is_string($kind) || ! isset($kinds[$kind]) || ! is_string($id) || preg_match('/^[\w-]{1,64}$/', $id) !== 1 || in_array($id, $ids, true)) {
                $this->errors["{$path}.{$index}"] = 'Bloc illisible.';

                continue;
            }
            $ids[] = $id;
            $fields = $this->fields($kinds[$kind], $block, "{$path}.{$index}.");
            if ($this->complete && $kind === 'doDont' && $fields['dos'] === [] && $fields['donts'] === []) {
                $this->errors["{$path}.{$index}.dos"] = 'Remplis ce champ.';
            }
            $clean[] = ['id' => $id, 'kind' => $kind, ...$fields];
        }
        if ($clean === []) {
            $this->need($field, $path);
        }
        $this->lawNeedsSource($clean, $path);

        return $clean;
    }

    /** @param list<array<string, mixed>> $blocks */
    private function lawNeedsSource(array $blocks, string $path): void
    {
        $citesLaw = array_any($blocks, fn (array $block): bool => ($block['note'] ?? '') === BlockDefinitions::LAW);
        $hasSource = array_any($blocks, fn (array $block): bool => $block['kind'] === BlockDefinitions::SOURCE);
        if ($this->complete && $citesLaw && ! $hasSource) {
            $this->errors[$path] = 'Cette fiche cite la loi : ajoute un bloc Source.';
        }
    }

    /** @return array<string, string> */
    private function map(mixed $value, string $path): array
    {
        $clean = [];
        foreach (is_array($value) ? $value : [] as $key => $text) {
            if (! is_string($key) || preg_match('/^[\w.]{1,80}$/', $key) !== 1 || ! is_string($text) || mb_strlen($text) > self::MAX_LONG) {
                $this->errors[$path] = 'Texte illisible.';
            } elseif (trim($text) !== '' && ($word = OriginalTexts::missingWord($this->texts->all()[$path][$key] ?? '', $text)) !== null) {
                $this->errors["{$path}.{$key}"] = "Garde {$word} : le site le remplace.";
            } elseif (trim($text) !== '') {
                // Vide : le texte d'origine du site revient
                $clean[$key] = trim($text);
            }
        }

        return $clean;
    }

    /** @return list<mixed> */
    private function list(mixed $value, string $path): array
    {
        if ($value === null) {
            return [];
        }
        if (! is_array($value) || ! array_is_list($value) || count($value) > self::MAX_ROWS) {
            $this->errors[$path] = 'Liste illisible ou trop longue.';

            return [];
        }

        return $value;
    }

    /** Champ vide : un défaut seulement pour publier, et s'il est obligatoire. */
    private function need(Field $field, string $path): void
    {
        if ($field->required && $this->complete) {
            $this->errors[$path] = 'Remplis ce champ.';
        }
    }
}
