<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Applique la décision de l'équipe. Accepter une traduction la valide ; accepter une correction dit qu'elle est faite.
 */

declare(strict_types=1);

namespace App\Modules\Community\Handlers;

use App\Modules\Community\Commands\DecideProposal;
use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Services\ProposalAccess;
use App\Modules\Content\Commands\SaveTranslation;
use App\Modules\Content\Models\Translation;
use App\Shared\Bus\Bus;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Auth\Access\AuthorizationException;

final readonly class DecideProposalHandler
{
    public function __construct(private Bus $bus, private ProposalAccess $access) {}

    /**
     * @throws RuleBroken si quelqu'un a déjà décidé
     * @throws AuthorizationException si le rôle ne le permet pas
     */
    public function handle(DecideProposal $command): null
    {
        $proposal = Proposal::query()->lockForUpdate()->findOrFail($command->proposalId);
        if (! in_array($proposal->kind, $this->access->kinds($command->user), true)) {
            throw new AuthorizationException('Ton rôle ne le permet pas.');
        }
        if (! in_array($proposal->status, ProposalStatus::open(), true)) {
            throw new RuleBroken('Quelqu\'un a déjà décidé pour cette proposition.');
        }
        if ($proposal->kind === ProposalKind::Translation) {
            $command->accept ? $this->validate($proposal, $command) : $this->withdraw($proposal);
        }
        // Le texte gardé est celui qui part sur le site, corrigé ou non
        $text = $command->accept && $proposal->kind === ProposalKind::Translation ? $command->text ?? $proposal->text : $proposal->text;
        $proposal->update(['status' => $command->accept ? ProposalStatus::Accepted : ProposalStatus::Refused, 'text' => $text, 'handled_by' => $command->user->id]);

        return null;
    }

    /** Une seule traduction par texte : les autres propositions n'attendent plus. */
    private function validate(Proposal $proposal, DecideProposal $command): void
    {
        $this->bus->run(new SaveTranslation((string) $proposal->entry_id, (string) $proposal->language, (string) $proposal->path, (string) $proposal->source, $command->text ?? $proposal->text, true, $command->user->id));
        Proposal::query()->whereKeyNot($proposal->id)->where(['kind' => ProposalKind::Translation, 'entry_id' => $proposal->entry_id, 'language' => $proposal->language, 'path' => $proposal->path])
            ->whereIn('status', ProposalStatus::open())->update(['status' => ProposalStatus::Refused, 'handled_by' => $command->user->id]);
    }

    /** Montrée par les confirmations, puis refusée : elle quitte le site, sauf si l'équipe l'a changée depuis. */
    private function withdraw(Proposal $proposal): void
    {
        $current = Translation::query()->where(['entry_id' => $proposal->entry_id, 'language' => $proposal->language, 'path' => $proposal->path])->first();
        if ($proposal->status === ProposalStatus::Shown && $current !== null && $current->shown_text === $proposal->text && ! $current->shown_reviewed) {
            $this->bus->run(new SaveTranslation((string) $proposal->entry_id, (string) $proposal->language, (string) $proposal->path, (string) $proposal->source, '', false, null));
        }
    }
}
