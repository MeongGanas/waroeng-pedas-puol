<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Hapus data menu contoh dari versi awal seeder yang tidak ada di menu asli
 * Waroeng Pedes Puooll (Bebek Goreng Sambal Mercon, Ayam Bakar Taliwang, dll).
 *
 * Menu yang sudah pernah dipesan tidak dihapus (order_items memakai
 * cascadeOnDelete, jadi riwayat pesanan akan ikut hilang), tetapi
 * disembunyikan dengan is_available = false.
 */
return new class extends Migration
{
    private const LEGACY_MENU_SLUGS = [
        'ayam-geprek-sambal-puooll',
        'bebek-goreng-sambal-mercon',
        'ayam-bakar-taliwang-pedes',
        'sambal-bakar-cumi-asin-petai',
        'sambal-bawang-juara-cobek',
        'mie-pedes-mampus-telur-kornet',
        'nasi-gila-mercon-puooll',
        'kulit-ayam-crispy-pedas-gurih',
        'tempe-mendoan-rawit-kecap-4-pcs',
        'nasi-putih-pulen',
        'es-jeruk-kelapa-muda-puooll',
        'es-teh-manis-melati-jumbo',
        'es-cincau-susu-gula-aren',
    ];

    private const LEGACY_CATEGORY_SLUGS = [
        'ayam-bebek-pedas',
        'sambal-bakar-cobek',
        'mie-nasi-pedas',
        'gorengan-pelengkap',
        'minuman-pereda-pedas',
    ];

    public function up(): void
    {
        $legacyMenuIds = DB::table('menus')
            ->whereIn('slug', self::LEGACY_MENU_SLUGS)
            ->pluck('id');

        if ($legacyMenuIds->isNotEmpty()) {
            $orderedIds = DB::table('order_items')
                ->whereIn('menu_id', $legacyMenuIds)
                ->distinct()
                ->pluck('menu_id');

            // Pernah dipesan: sembunyikan saja agar riwayat pesanan tetap utuh
            DB::table('menus')
                ->whereIn('id', $orderedIds)
                ->update(['is_available' => false, 'updated_at' => now()]);

            // Belum pernah dipesan: hapus
            DB::table('menus')
                ->whereIn('id', $legacyMenuIds->diff($orderedIds))
                ->delete();
        }

        // Hapus kategori lama yang sudah tidak punya menu
        DB::table('categories')
            ->whereIn('slug', self::LEGACY_CATEGORY_SLUGS)
            ->whereNotExists(function ($query) {
                $query->select(DB::raw(1))
                    ->from('menus')
                    ->whereColumn('menus.category_id', 'categories.id');
            })
            ->delete();
    }

    public function down(): void
    {
        // Data contoh lama tidak dikembalikan.
    }
};
