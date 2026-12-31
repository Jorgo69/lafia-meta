<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ce qu'un rôle peut permettre. Les rôles se composent dans l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Team\Enums;

enum Permission: string
{
    case Edit = 'edit';
    case Publish = 'publish';
    case Confirm = 'confirm';
    case Translate = 'translate';
    case Laws = 'laws';
    case Settings = 'settings';
    case Team = 'team';

    /** Ce que l'équipe lit. */
    public function label(): string
    {
        return match ($this) {
            self::Edit => 'Écrire les contenus',
            self::Publish => 'Publier et retirer du site',
            self::Confirm => 'Confirmer les numéros et les fiches',
            self::Translate => 'Traduire',
            self::Laws => 'Suivre les nouvelles lois',
            self::Settings => 'Régler le site : menu, langues, textes, couleurs',
            self::Team => 'Gérer l\'équipe et les rôles',
        };
    }
}
