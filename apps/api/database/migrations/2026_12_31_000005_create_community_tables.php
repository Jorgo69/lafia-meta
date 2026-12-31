<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Propositions des visiteurs et confirmations. Ni nom, ni numéro, ni adresse de connexion.
 */

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('proposals', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            // App\Modules\Community\Enums\ProposalKind et ProposalStatus
            $table->string('kind', 20);
            $table->string('status', 20);
            // Traduction : quel texte, dans quelle langue, depuis quel original
            $table->foreignUuid('entry_id')->nullable()->constrained('entries')->cascadeOnDelete();
            $table->string('path', 190)->nullable();
            $table->string('language', 12)->nullable();
            $table->text('source')->nullable();
            // Correction : quelle page, quel souci (CorrectionReason)
            $table->string('page', 190)->nullable();
            $table->string('reason', 20)->nullable();
            $table->text('text');
            $table->unsignedInteger('confirmations')->default(1);
            $table->unsignedInteger('objections')->default(0);
            $table->foreignUuid('handled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['status', 'kind']);
            $table->index(['entry_id', 'language', 'path']);
        });

        Schema::create('proposal_votes', function (Blueprint $table): void {
            $table->id();
            $table->foreignUuid('proposal_id')->constrained('proposals')->cascadeOnDelete();
            // Empreinte d'un numéro tiré au hasard par le téléphone : empêche de voter deux fois, ne dit pas qui
            $table->string('voter', 64);
            $table->boolean('agrees');
            $table->unique(['proposal_id', 'voter']);
        });

        // Base déjà remplie : sans ces deux réglages, l'admin les afficherait éteints
        foreach (DB::table('entries')->where('type', 'settings')->get() as $entry) {
            $on = fn (?string $json): ?string => $json === null ? null : (string) json_encode([...json_decode($json, true), 'communityOpen' => true, 'communityShows' => true], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            DB::table('entries')->where('id', $entry->id)->update(['data' => $on($entry->data), 'draft' => $on($entry->draft)]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('proposal_votes');
        Schema::dropIfExists('proposals');
    }
};
