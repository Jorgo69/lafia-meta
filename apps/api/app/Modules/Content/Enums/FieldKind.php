<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Natures de champ : elles règlent le contrôle, le formulaire de l'admin et ce qui se traduit.
 */

declare(strict_types=1);

namespace App\Modules\Content\Enums;

enum FieldKind: string
{
    /** Texte court. */
    case Text = 'text';
    /** Texte de plusieurs lignes. */
    case LongText = 'longText';
    case Choice = 'choice';
    case Icon = 'icon';
    case Illustration = 'illustration';
    case Tint = 'tint';
    case Color = 'color';
    /** Page du site (« /ussd »). */
    case Path = 'path';
    /** Site officiel (« https:// »). */
    case Url = 'url';
    case Phone = 'phone';
    case Phones = 'phones';
    /** Numéro court ou code à composer. */
    case Dial = 'dial';
    case Boolean = 'boolean';
    /** Un autre élément, par son repère. */
    case Reference = 'reference';
    case References = 'references';
    /** Lignes ayant chacune leurs champs. */
    case Rows = 'rows';
    /** Liste de phrases. */
    case Lines = 'lines';
    /** Contenu d'une fiche. */
    case Blocks = 'blocks';
    /** Textes rangés par clé. */
    case Map = 'map';
}
