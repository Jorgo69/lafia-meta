<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Remet chaque demande à son exécutant, trouvé par son nom : Commands\PublishEntry va à Handlers\PublishEntryHandler. Une commande s'exécute dans une transaction : elle réussit entière ou pas du tout.
 */

declare(strict_types=1);

namespace App\Shared\Bus;

use Illuminate\Contracts\Container\Container;
use Illuminate\Database\ConnectionInterface;
use RuntimeException;

final readonly class Bus
{
    /** Deux personnes au même instant : si la base en refuse une, on recommence pour elle. */
    private const int TRIES = 3;

    public function __construct(private Container $container, private ConnectionInterface $database) {}

    /** Exécute une demande de changement. */
    public function run(Command $command): mixed
    {
        return $this->database->transaction(fn (): mixed => $this->handler($command)->handle($command), self::TRIES);
    }

    /** Répond à une demande de lecture. */
    public function ask(Query $query): mixed
    {
        return $this->handler($query)->handle($query);
    }

    /** @throws RuntimeException si l'exécutant n'existe pas : c'est une faute de programmation */
    private function handler(object $message): object
    {
        $class = preg_replace('/\\\\(Commands|Queries)\\\\(\w+)$/', '\\\\Handlers\\\\$2Handler', $message::class);
        if ($class === null || ! class_exists($class)) {
            throw new RuntimeException('Aucun exécutant pour '.$message::class);
        }

        return $this->container->make($class);
    }
}
