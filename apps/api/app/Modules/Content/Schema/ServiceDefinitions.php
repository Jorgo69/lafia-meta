<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Champs des urgences, codes USSD, pharmacies et conseils.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Content\Enums\FieldKind as K;

final class ServiceDefinitions
{
    private const string HELP = 'Urgences';

    private const string DAILY = 'Services';

    /** @return list<Field> d'où vient l'information */
    private static function source(): array
    {
        return [
            Field::text('sourceTitle', 'Source'),
            Field::text('sourceReference', 'Référence', 'Qui publie, et quand'),
            Field::of(K::Url, 'sourceTo', 'Adresse de la source', required: false),
            Field::text('sourceLinkText', 'Texte du lien', required: false),
        ];
    }

    /** @return list<Definition> */
    public static function all(): array
    {
        return [
            new Definition(T::EmergencyNumber, self::HELP, 'Numéros d\'urgence', [
                Field::text('label', 'Service'),
                Field::of(K::Dial, 'number', 'Numéro'),
                Field::text('hint', 'Quand l\'appeler', required: false),
                Field::link(T::EmergencyGroup, 'group', 'Groupe', 'Vide : danger immédiat, dans le panneau rouge', required: false),
            ], confirmed: true),
            new Definition(T::FireStation, self::HELP, 'Pompiers par commune', [
                Field::name('name', 'Commune'),
                Field::name('department', 'Département'),
                Field::of(K::Phone, 'mtn', 'Depuis MTN'),
                Field::of(K::Phone, 'moov', 'Depuis Moov'),
                Field::of(K::Phone, 'celtiis', 'Depuis Celtiis'),
            ], confirmed: true),
            new Definition(T::EmergencyGroup, self::HELP, 'Groupes de numéros', [Field::text('title', 'Titre')]),
            new Definition(T::Emergency, self::HELP, 'Page Urgences', [
                Field::text('title', 'Titre'),
                Field::text('keywords', 'Mots de recherche', 'Séparés par un espace', required: false),
                Field::text('callTitle', 'Titre « Quoi dire »'),
                Field::rows('callSteps', 'Quoi dire au téléphone', [Field::text('title', 'Étape'), Field::long('text', 'Détail', required: false)]),
                Field::text('fireTitle', 'Titre des pompiers'),
                Field::text('fireHint', 'Aide des pompiers', required: false),
                Field::text('fireSource', 'Source des pompiers', required: false),
                ...self::source(),
            ], single: true, confirmed: true),

            new Definition(T::UssdCode, self::DAILY, 'Codes USSD', [
                Field::text('label', 'À quoi il sert'),
                Field::of(K::Dial, 'code', 'Code affiché'),
                Field::of(K::Dial, 'dial', 'Code composé', 'Seulement si la personne doit finir elle-même (« *126* »)', required: false),
                Field::text('hint', 'Précision', required: false),
                Field::link(T::Network, 'network', 'Réseau'),
                Field::text('group', 'Groupe', 'Les codes de même groupe s\'affichent ensemble'),
            ], confirmed: true),
            new Definition(T::Network, self::DAILY, 'Réseaux', [Field::name('label', 'Nom')]),
            new Definition(T::Ussd, self::DAILY, 'Page Codes USSD', [
                Field::text('title', 'Titre'),
                Field::of(K::Illustration, 'illustration', 'Image'),
                Field::text('warningTitle', 'Titre de l\'avertissement'),
                Field::long('warningText', 'Avertissement'),
                ...self::source(),
            ], single: true, confirmed: true),

            new Definition(T::Pharmacy, self::DAILY, 'Pharmacies', [
                Field::name('name', 'Nom'),
                Field::name('commune', 'Commune'),
                Field::name('area', 'Quartier ou repère', required: false),
                Field::of(K::Phones, 'phones', 'Numéros'),
            ], confirmed: true),
            new Definition(T::Pharmacies, self::DAILY, 'Page Pharmacies', [
                Field::text('title', 'Titre'),
                Field::of(K::Illustration, 'illustration', 'Image'),
                Field::text('noticeTitle', 'Titre du message'),
                Field::long('noticeText', 'Message'),
                ...self::source(),
            ], single: true, confirmed: true),

            new Definition(T::Tip, self::DAILY, 'Conseils', [
                Field::text('title', 'Situation'),
                Field::long('text', 'Conseil'),
                Field::link(T::TipCategory, 'category', 'Thème'),
                Field::of(K::Path, 'to', 'Page qui aide', required: false),
                Field::text('linkText', 'Texte du lien', required: false),
            ]),
            new Definition(T::TipCategory, self::DAILY, 'Thèmes des conseils', [Field::text('label', 'Nom'), Field::of(K::Icon, 'icon', 'Icône')]),
            new Definition(T::Tips, self::DAILY, 'Page Conseils', [Field::text('title', 'Titre'), Field::of(K::Illustration, 'illustration', 'Image')], single: true, confirmed: true),
        ];
    }
}
