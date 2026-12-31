<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Qui décide de quoi : les traductions à qui traduit, les corrections à qui écrit les contenus.
 */

declare(strict_types=1);

namespace App\Modules\Community\Services;

use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\User;

final class ProposalAccess
{
    /** @return list<ProposalKind> natures que cette personne voit et décide */
    public function kinds(User $user): array
    {
        return [
            ...($user->allows(Permission::Translate) ? [ProposalKind::Translation] : []),
            ...($user->allows(Permission::Edit) ? [ProposalKind::Correction] : []),
        ];
    }
}
