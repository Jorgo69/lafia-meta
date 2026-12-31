<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Applique la décision d'une personne sur un texte repéré.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Handlers;

use App\Modules\Content\Commands\CreateEntry;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Laws\Commands\DecideLaw;
use App\Modules\Laws\Enums\LawAlertStatus;
use App\Modules\Laws\Models\LawAlert;
use App\Shared\Bus\Bus;
use App\Shared\Exceptions\RuleBroken;
use Illuminate\Support\Str;

final readonly class DecideLawHandler
{
    private const int MAX_TITLE = 300;

    public function __construct(private Bus $bus) {}

    /**
     * @return Entry|null le brouillon à réécrire en mots simples, si le texte est gardé
     *
     * @throws RuleBroken si quelqu'un a déjà décidé
     */
    public function handle(DecideLaw $command): ?Entry
    {
        $alert = LawAlert::query()->lockForUpdate()->findOrFail($command->alertId);
        if ($alert->status !== LawAlertStatus::New) {
            throw new RuleBroken('Quelqu\'un a déjà décidé pour ce texte.');
        }
        $alert->update(['status' => $command->keep ? LawAlertStatus::Kept : LawAlertStatus::Ignored, 'handled_by' => $command->userId]);

        return $command->keep
            ? $this->bus->run(new CreateEntry(ContentType::Law, ['title' => Str::limit($alert->title, self::MAX_TITLE - 1, '…'), 'reference' => $alert->reference, 'to' => $alert->url], $command->userId))
            : null;
    }
}
