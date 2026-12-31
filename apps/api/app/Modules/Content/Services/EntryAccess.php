<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Les réglages du site (menu, langues, textes, couleurs) demandent un droit de plus que les contenus.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\User;
use Illuminate\Auth\Access\AuthorizationException;

final class EntryAccess
{
    private const array SETTINGS = [ContentType::Settings, ContentType::Language, ContentType::Texts, ContentType::Theme];

    /** @throws AuthorizationException si le rôle ne suffit pas */
    public function check(User $user, ContentType $type): void
    {
        if (in_array($type, self::SETTINGS, true) && ! $user->allows(Permission::Settings)) {
            throw new AuthorizationException('Ton rôle ne permet pas de régler le site.');
        }
    }
}
