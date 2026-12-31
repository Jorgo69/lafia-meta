<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Veille des lois : repère les textes nouveaux du site officiel. Une personne décide ensuite dans l'admin.
 */

declare(strict_types=1);

namespace App\Console;

use App\Modules\Laws\Commands\RecordLaws;
use App\Modules\Laws\Services\OfficialLawList;
use App\Shared\Bus\Bus;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('lafia:watch-laws')]
#[Description('Repère les nouvelles lois sur le site officiel')]
final class WatchLawsCommand extends Command
{
    /** Une page illisible fait échouer la commande : le silence cacherait une veille morte. */
    public function handle(Bus $bus, OfficialLawList $list): int
    {
        $added = $bus->run(new RecordLaws($list->fetch(config('lafia.laws_url'))));
        $this->line("Textes nouveaux : {$added}");

        return self::SUCCESS;
    }
}
