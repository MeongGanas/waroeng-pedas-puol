<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // sambal_type & portion_size ditambahkan ke migrasi awal setelah migrasi
        // itu sudah dijalankan di server produksi, jadi kolomnya bisa belum ada.
        // Tambahkan hanya kolom yang belum ada.
        Schema::table('order_items', function (Blueprint $table) {
            if (!Schema::hasColumn('order_items', 'sambal_type')) {
                // Sambal Bawang, Sambal Tomat, Sambal Tempong, Sambal Matah
                $table->string('sambal_type', 50)->nullable();
            }
            if (!Schema::hasColumn('order_items', 'portion_size')) {
                // K, J, SJ
                $table->string('portion_size', 50)->nullable();
            }
            if (!Schema::hasColumn('order_items', 'rice_type')) {
                // Nasi Putih / Nasi Daun Jeruk (khusus menu Penyetan)
                $table->string('rice_type', 50)->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('order_items', function (Blueprint $table) {
            if (Schema::hasColumn('order_items', 'rice_type')) {
                $table->dropColumn('rice_type');
            }
        });
    }
};
