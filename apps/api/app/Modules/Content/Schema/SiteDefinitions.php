<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Champs des droits, des pages et des réglages du site.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Content\Enums\FieldKind as K;

final class SiteDefinitions
{
    private const string RIGHTS = '229 Citoyen';

    private const string PAGES = 'Pages';

    private const string SITE = 'Réglages du site';

    /** @return list<Field> un lien avec son icône */
    private static function service(): array
    {
        return [Field::text('title', 'Titre'), Field::text('hint', 'Précision', required: false), Field::of(K::Path, 'to', 'Page'), Field::of(K::Icon, 'icon', 'Icône'), Field::of(K::Tint, 'tint', 'Couleur')];
    }

    /** @return list<Definition> */
    public static function all(): array
    {
        return [
            new Definition(T::Guide, self::RIGHTS, 'Fiches', [
                Field::text('title', 'Situation', 'Comme la personne le dirait : « On me renvoie du travail »'),
                Field::text('hint', 'Précision'),
                Field::link(T::Topic, 'topic', 'Rubrique'),
                Field::of(K::Icon, 'icon', 'Icône'),
                Field::text('keywords', 'Mots de recherche', 'Séparés par un espace', required: false),
                Field::link(T::EmergencyNumber, 'numbers', 'Qui appeler', required: false, many: true),
                Field::of(K::Boolean, 'sensitive', 'Sujet à cacher vite', 'Montre « Quitter vite » et empêche de garder la fiche', required: false),
                Field::of(K::Blocks, 'blocks', 'Contenu', required: false),
            ], confirmed: true, help: 'Confirmer une fiche veut dire : un juriste l\'a relue.'),
            new Definition(T::Topic, self::RIGHTS, 'Rubriques', [Field::text('title', 'Titre'), Field::text('hint', 'Précision'), Field::of(K::Illustration, 'illustration', 'Image'), Field::of(K::Tint, 'tint', 'Couleur')]),
            new Definition(T::Law, self::RIGHTS, 'Nouvelles lois', [Field::text('title', 'Ce qu\'elle règle', 'En mots simples'), Field::name('reference', 'Référence', '« Loi n° 2026-18 du 10 novembre 2026 »'), Field::of(K::Url, 'to', 'Texte officiel')]),
            new Definition(T::Citizen, self::RIGHTS, 'Page 229 Citoyen', [Field::text('title', 'Titre'), Field::of(K::Illustration, 'illustration', 'Image'), Field::text('topicsTitle', 'Titre des rubriques'), Field::text('lawsTitle', 'Titre des lois'), Field::long('lawsHint', 'Aide des lois', required: false)], single: true),

            new Definition(T::Home, self::PAGES, 'Accueil', [
                Field::text('title', 'Grand titre'),
                Field::of(K::Illustration, 'illustration', 'Image'),
                Field::text('searchPlaceholder', 'Exemples dans la recherche'),
                Field::text('topicsTitle', 'Titre des rubriques'),
                Field::text('servicesTitle', 'Titre des services'),
                Field::rows('services', 'Services', self::service()),
                Field::text('seoTitle', 'Titre dans Google'),
                Field::long('seoDescription', 'Résumé dans Google'),
            ], single: true),
            new Definition(T::More, self::PAGES, 'Plus', [Field::text('title', 'Titre'), Field::of(K::Illustration, 'illustration', 'Image'), Field::rows('groups', 'Groupes de liens', [Field::text('title', 'Titre'), Field::rows('links', 'Liens', self::service())])], single: true),
            new Definition(T::Page, self::PAGES, 'Pages d\'information', [Field::text('title', 'Titre'), Field::of(K::Illustration, 'illustration', 'Image'), Field::of(K::Blocks, 'blocks', 'Contenu')], confirmed: true),

            new Definition(T::Settings, self::SITE, 'Nom et menu', [Field::name('name', 'Nom du site'), Field::rows('menu', 'Menu', [Field::text('label', 'Nom'), Field::of(K::Path, 'to', 'Page'), Field::of(K::Icon, 'icon', 'Icône')], 'Quatre entrées tiennent au téléphone'), Field::of(K::Boolean, 'communityOpen', 'Les visiteurs peuvent aider', 'Proposer une traduction, signaler une erreur', required: false), Field::of(K::Boolean, 'communityShows', 'Montrer seule une traduction assez confirmée', 'Titres, menus et boutons seulement. Les secours, les droits et les codes attendent toujours l\'équipe', required: false)], single: true),
            new Definition(T::Language, self::SITE, 'Langues', [Field::name('label', 'Nom, dans sa langue'), Field::of(K::Boolean, 'visible', 'Proposée aux visiteurs', 'Même incomplète : le français comble les trous', required: false), Field::of(K::Boolean, 'rightToLeft', 'S\'écrit de droite à gauche', 'Comme l\'arabe', required: false), Field::of(K::Lines, 'letters', 'Lettres et tons absents du clavier', 'Proposés en un appui pendant la traduction', required: false)], help: 'La première est celle de l\'original.'),
            new Definition(T::Texts, self::SITE, 'Textes des boutons et messages', [Field::of(K::Map, 'site', 'Textes du site', required: false), Field::of(K::Map, 'components', 'Boutons et messages communs', required: false)], single: true, help: 'Garde les mots entre accolades : {count} devient un nombre.'),
            new Definition(T::Theme, self::SITE, 'Couleurs', [Field::rows('colors', 'Couleurs changées', [Field::of(K::Choice, 'name', 'Couleur'), Field::of(K::Color, 'light', 'Clair'), Field::of(K::Color, 'dark', 'Sombre'), Field::of(K::Color, 'sun', 'Plein soleil')], 'Les autres gardent la valeur du design system', required: false)], single: true),
        ];
    }
}
