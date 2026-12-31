<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: L'équipe accepte ou refuse une proposition.
 */

declare(strict_types=1);

namespace App\Modules\Community\Commands;

use App\Modules\Team\Models\User;
use App\Shared\Bus\Command;

/** `text` : la traduction corrigée par l'équipe ; vide : telle que proposée. */
final readonly class DecideProposal implements Command
{
    public function __construct(public string $proposalId, public bool $accept, public ?string $text, public User $user) {}
}
