<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Champs de chaque bloc d'une fiche. Mêmes natures que BlockKind dans le design system.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\FieldKind as K;

final class BlockDefinitions
{
    /** Nature d'un encadré qui cite la loi : la fiche doit alors dire d'où elle le tient. */
    public const string LAW = 'law';

    public const string SOURCE = 'source';

    /** @return array<string, list<Field>> champs par nature de bloc */
    public static function all(): array
    {
        return [
            'text' => [Field::text('title', 'Titre', required: false), Field::long('text', 'Texte')],
            'steps' => [Field::text('title', 'Titre', required: false), Field::rows('steps', 'Étapes', [Field::text('title', 'Étape'), Field::long('text', 'Détail', required: false)])],
            'note' => [Field::of(K::Choice, 'note', 'Nature'), Field::text('title', 'Titre', required: false), Field::long('text', 'Texte')],
            'doDont' => [Field::lines('dos', 'À faire'), Field::lines('donts', 'À ne pas faire')],
            'facts' => [Field::rows('facts', 'Chiffres', [Field::text('value', 'Chiffre'), Field::text('label', 'Ce que c\'est')])],
            'question' => [Field::text('title', 'Question'), Field::long('text', 'Réponse')],
            'call' => [Field::of(K::Phone, 'number', 'Numéro'), Field::text('label', 'Service')],
            'source' => [Field::text('title', 'Titre du texte'), Field::name('reference', 'Référence', required: false), Field::of(K::Url, 'to', 'Adresse', required: false), Field::name('checkedOn', 'Vérifié le', required: false)],
        ];
    }
}
