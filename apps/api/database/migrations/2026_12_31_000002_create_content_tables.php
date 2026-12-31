<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu du site : éléments, traductions texte par texte, historique, numéro de version.
 */

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('entries', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            // App\Modules\Content\Enums\ContentType
            $table->string('type', 40);
            $table->string('slug', 120);
            $table->unsignedInteger('position')->default(0);
            // Ce que le site montre ; vide : jamais publié
            $table->json('data')->nullable();
            // Changements pas encore publiés
            $table->json('draft')->nullable();
            $table->boolean('archived')->default(false);
            // Jour où l'équipe a confirmé l'information publiée
            $table->date('checked_on')->nullable();
            $table->foreignUuid('checked_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->unique(['type', 'slug']);
            $table->index(['type', 'position']);
        });

        Schema::create('translations', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('entry_id')->constrained('entries')->cascadeOnDelete();
            $table->string('language', 12);
            // Où se trouve le texte dans l'élément (« blocks.#steps.title »)
            $table->string('path', 190);
            $table->text('text');
            // Original au moment de traduire : s'il change, la traduction est à revoir
            $table->text('source');
            $table->timestamp('validated_at')->nullable();
            $table->foreignUuid('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['entry_id', 'language', 'path']);
        });

        Schema::create('revisions', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('entry_id')->constrained('entries')->cascadeOnDelete();
            $table->foreignUuid('user_id')->nullable()->constrained('users')->nullOnDelete();
            // App\Modules\Content\Enums\RevisionAction
            $table->string('action', 20);
            $table->json('data')->nullable();
            // Rang dans l'historique : deux actions dans la même seconde gardent leur ordre
            $table->unsignedInteger('number');
            $table->timestamp('created_at')->nullable();
            $table->unique(['entry_id', 'number']);
        });

        // Une seule ligne : avance à chaque changement visible, les téléphones se remettent à jour dessus
        Schema::create('content_versions', function (Blueprint $table): void {
            $table->unsignedInteger('id')->primary();
            $table->unsignedBigInteger('number');
            $table->date('day');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('content_versions');
        Schema::dropIfExists('revisions');
        Schema::dropIfExists('translations');
        Schema::dropIfExists('entries');
    }
};
