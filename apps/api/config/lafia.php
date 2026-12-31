<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Réglages propres à Lafia.
 */

declare(strict_types=1);

return [
    // Page officielle surveillée par la veille
    'laws_url' => env('LAFIA_LAWS_URL', 'https://sgg.gouv.bj/documentheque/lois/'),
    // Contenus de départ, un fichier par nature
    'content_path' => database_path('content'),
    // Copie de secours embarquée dans le site
    'snapshot' => ['content' => base_path('../web/server/assets/content.json'), 'site' => base_path('../web/shared/data/site.json')],
    // Copies de la base : une par jour, deux semaines gardées
    'backup' => ['path' => env('LAFIA_BACKUP_PATH', storage_path('app/backups')), 'keep' => 14],
];
