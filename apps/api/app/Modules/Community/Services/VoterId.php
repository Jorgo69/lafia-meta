<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Transforme le numéro tiré au hasard par le téléphone en empreinte : la base ne garde rien qui serve ailleurs.
 */

declare(strict_types=1);

namespace App\Modules\Community\Services;

final class VoterId
{
    public function of(string $phone): string
    {
        return hash_hmac('sha256', $phone, (string) config('app.key'));
    }
}
