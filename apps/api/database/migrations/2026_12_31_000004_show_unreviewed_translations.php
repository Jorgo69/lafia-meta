<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Une traduction se montre avant d'être relue. Ce que le site montre est rangé à part de ce qui s'écrit.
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
        Schema::table('translations', function (Blueprint $table): void {
            // Ce que les visiteurs lisent ; vide : rien, le français reste. Une phrase à moitié tapée ne sort jamais
            $table->text('shown_text')->nullable();
            // Original au moment où elle a été montrée
            $table->text('shown_source')->nullable();
            // Relue par l'équipe ; sinon le site le dit et garde le français à côté
            $table->boolean('shown_reviewed')->default(false);
        });
        DB::table('translations')->whereNotNull('validated_at')->update(['shown_text' => DB::raw('text'), 'shown_source' => DB::raw('source'), 'shown_reviewed' => true]);
    }

    public function down(): void
    {
        Schema::table('translations', function (Blueprint $table): void {
            $table->dropColumn(['shown_text', 'shown_source', 'shown_reviewed']);
        });
    }
};
