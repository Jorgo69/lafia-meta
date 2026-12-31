<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Range une traduction proposée. La même, déjà proposée par quelqu'un, compte comme une confirmation.
 */

declare(strict_types=1);

namespace App\Modules\Community\Handlers;

use App\Modules\Community\Commands\ProposeTranslation;
use App\Modules\Community\Enums\ProposalKind;
use App\Modules\Community\Enums\ProposalStatus;
use App\Modules\Community\Models\Proposal;
use App\Modules\Community\Services\Ballot;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\OriginalTexts;
use App\Modules\Content\Services\TranslatableTexts;
use App\Shared\Exceptions\RuleBroken;

final readonly class ProposeTranslationHandler
{
    /** Au-delà, mieux vaut confirmer une de celles qui sont là. */
    private const int MAX_OPEN = 5;

    public function __construct(private ContentSchema $schema, private TranslatableTexts $texts, private Ballot $ballot) {}

    /** @throws RuleBroken si la langue ou le texte n'existe pas (ou plus) */
    public function handle(ProposeTranslation $command): null
    {
        $languages = Entry::query()->where('type', ContentType::Language)->where('archived', false)->orderBy('position')->get();
        if (! $languages->skip(1)->contains(fn (Entry $one): bool => $one->slug === $command->language && ($one->data['visible'] ?? false))) {
            throw new RuleBroken('Cette langue ne se traduit pas ici.');
        }
        $entry = Entry::query()->whereNotNull('data')->where('archived', false)->findOrFail($command->entryId);
        $original = $this->texts->list($this->schema->of($entry->type), $entry->data ?? [])[$command->path]['text'] ?? null;
        if ($original === null || $original !== $command->source) {
            throw new RuleBroken('Le texte d\'origine vient de changer. Recharge la page.');
        }
        if (($word = OriginalTexts::missingWord($original, $command->text)) !== null) {
            throw new RuleBroken("Garde {$word} dans la traduction : le site le remplace.");
        }
        // Une adresse glissée dans une traduction enverrait les gens ailleurs
        if (preg_match('#https?://|www\.#i', $command->text) === 1 && preg_match('#https?://|www\.#i', $original) !== 1) {
            throw new RuleBroken('Une traduction ne contient pas de lien.');
        }
        $open = Proposal::query()->where(['kind' => ProposalKind::Translation, 'entry_id' => $entry->id, 'language' => $command->language, 'path' => $command->path, 'source' => $original])->whereIn('status', ProposalStatus::open())->get();
        $same = $open->firstWhere('text', $command->text);
        if ($same === null && $open->count() >= self::MAX_OPEN) {
            throw new RuleBroken('Ce texte a déjà plusieurs propositions. Confirme la meilleure.');
        }
        $proposal = $same ?? Proposal::query()->create(['kind' => ProposalKind::Translation, 'status' => ProposalStatus::New, 'entry_id' => $entry->id, 'language' => $command->language, 'path' => $command->path, 'source' => $original, 'text' => $command->text]);
        $this->ballot->cast($proposal, $command->voter, true);

        return null;
    }
}
