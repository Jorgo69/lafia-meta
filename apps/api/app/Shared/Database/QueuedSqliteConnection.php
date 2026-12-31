<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 20:43
 * @ Description: SQLite : chaque changement prend sa place avant de lire. Deux écritures au même instant se suivent, aucune n'est refusée.
 */

declare(strict_types=1);

namespace App\Shared\Database;

use Illuminate\Database\SQLiteConnection;
use Override;
use PDOException;

/** Laravel le fait seul à partir de PHP 8.4 (`transaction_mode`) ; avant, il ignore ce réglage. */
final class QueuedSqliteConnection extends SQLiteConnection
{
    #[Override]
    protected function executeBeginTransactionStatement(): void
    {
        parent::executeBeginTransactionStatement();
        try {
            // Écrit la valeur déjà là : rien ne change, mais SQLite nous réserve l'écriture, ou nous fait attendre (busy_timeout)
            $this->getPdo()->exec('PRAGMA user_version = 0');
        } catch (PDOException $refused) {
            $this->getPdo()->rollBack();

            throw $refused;
        }
    }
}
