<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Menu;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class WaroengSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Penyetan',
                'slug' => 'penyetan',
                'icon' => 'Flame',
                'sort_order' => 1,
                'menus' => [
                    [
                        'name' => 'Nasi Ayam Penyet',
                        'description' => 'Nasi putih hangat dengan ayam goreng gurih dipenyet di atas cobek sambal pilihan.',
                        'price' => 23000,
                        'image_url' => '/images/menu/nasi-ayam-penyet.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Ayam Geprek',
                        'description' => 'Ayam crispy renyah digeprek hancur berpadu dengan sambal pedas nampol.',
                        'price' => 23000,
                        'image_url' => '/images/menu/nasi-ayam-geprek.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Siomay Penyet',
                        'description' => 'Siomay goreng kenyal gurih dipenyet dengan sambal khas Waroeng Pedes Puooll.',
                        'price' => 20000,
                        'image_url' => '/images/menu/nasi-siomay-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Kekian Penyet',
                        'description' => 'Kekian udang/ayam gurih lembut digoreng renyah dan dipenyet di cobek.',
                        'price' => 20000,
                        'image_url' => '/images/menu/nasi-kekian-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Tahu Bakso Penyet',
                        'description' => 'Tahu bakso isi daging sapi gurih tebal digoreng lalu dipenyet dengan sambal pedas mantap.',
                        'price' => 20000,
                        'image_url' => '/images/menu/nasi-tahu-bakso-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Tahu Tempe Penyet',
                        'description' => 'Penyetan hemat nikmat: perpaduan tahu dan tempe goreng renyah dengan sambal segar.',
                        'price' => 12000,
                        'image_url' => '/images/menu/nasi-tahu-tempe-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Bakwan Penyet',
                        'description' => 'Bakwan sayur / bakso goreng renyah dipenyet sambal cobek sedap.',
                        'price' => 23000,
                        'image_url' => '/images/menu/nasi-bakwan-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Terong Penyet',
                        'description' => 'Terong ungu goreng manis lembut berpadu sempurna dengan pedasnya sambal ulek.',
                        'price' => 12000,
                        'image_url' => '/images/menu/nasi-terong-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Telor / Crispy Penyet',
                        'description' => 'Telur dadar crispy mengembang gurih dipenyet di atas ulekan sambal.',
                        'price' => 12000,
                        'image_url' => '/images/menu/nasi-telor-crispy-penyet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Telor Kornet',
                        'description' => 'Nasi hangat disajikan dengan dadar telur campur kornet sapi gurih lezat.',
                        'price' => 15000,
                        'image_url' => '/images/menu/nasi-telor-kornet.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Lele Penyet',
                        'description' => 'Ikan lele goreng kering renyah bumbu ketumbar dipenyet dengan sambal khas.',
                        'price' => 20000,
                        'image_url' => '/images/menu/nasi-lele-penyet.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Kulit Penyet',
                        'description' => 'Kulit ayam goreng super kriuk renyah dipadukan sambal pedas puooll.',
                        'price' => 17000,
                        'image_url' => '/images/menu/nasi-ayam-geprek.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                ]
            ],
            [
                'name' => 'Indomie',
                'slug' => 'indomie',
                'icon' => 'Bowl',
                'sort_order' => 2,
                'menus' => [
                    [
                        'name' => 'Indomie Rebus / Goreng',
                        'description' => 'Indomie original kenyal gurih, pilihan rebus atau goreng.',
                        'price' => 6000,
                        'image_url' => '/images/menu/indomie-rebus-goreng.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Indomie Telor',
                        'description' => 'Indomie hangat lezat disajikan dengan telur setengah matang atau ceplok matang.',
                        'price' => 10000,
                        'image_url' => '/images/menu/indomie-telor.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Indomie Double Telor',
                        'description' => 'Porsi ekstra puas: Indomie dengan 2 butir telur nikmat.',
                        'price' => 16000,
                        'image_url' => '/images/menu/indomie-telor.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Indomie Telor Kornet',
                        'description' => 'Menu warung legendaris: Indomie dengan telur dan tumisan kornet sapi gurih.',
                        'price' => 16000,
                        'image_url' => '/images/menu/indomie-telor-kornet.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                ]
            ],
            [
                'name' => 'Rice Bowl',
                'slug' => 'rice-bowl',
                'icon' => 'Utensils',
                'sort_order' => 3,
                'menus' => [
                    [
                        'name' => 'Rice Bowl Saos Asam Manis',
                        'description' => 'Nasi mangkok dengan potongan ayam krispi disiram saos asam manis segar dengan bawang bombay.',
                        'price' => 18000,
                        'image_url' => '/images/menu/rice-bowl-saos-asam-manis.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Rice Bowl Saos Teriyaki',
                        'description' => 'Ayam krispi lezat berbalut saos teriyaki khas Jepang yang manis gurih legit.',
                        'price' => 18000,
                        'image_url' => '/images/menu/rice-bowl-saos-teriyaki.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Rice Bowl Saos Jamur',
                        'description' => 'Nasi hangat dengan topping daging ayam saos jamur kental yang gurih creamy.',
                        'price' => 18000,
                        'image_url' => '/images/menu/rice-bowl-saos-jamur.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                ]
            ],
            [
                'name' => 'Nasi Goreng + Capcay',
                'slug' => 'nasi-goreng-capcay',
                'icon' => 'Sparkles',
                'sort_order' => 4,
                'menus' => [
                    [
                        'name' => 'Nasgor Ayam',
                        'description' => 'Nasi goreng racikan bumbu khas warung dengan suwiran ayam gurih dan aroma smokey wajan.',
                        'price' => 15000,
                        'image_url' => '/images/menu/nasgor-ayam.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasgor Ayam + Telor',
                        'description' => 'Nasi goreng ayam spesial dilengkapi telur mata sapi atau telur dadar hangat.',
                        'price' => 20000,
                        'image_url' => '/images/menu/nasgor-ayam.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasgor Sosis',
                        'description' => 'Nasi goreng lezat dengan limpahan potongan sosis sapi gurih.',
                        'price' => 23000,
                        'image_url' => '/images/menu/nasgor-sosis.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasgor Nuget',
                        'description' => 'Nasi goreng nikmat disajikan dengan potongan nuget ayam renyah.',
                        'price' => 23000,
                        'image_url' => '/images/menu/nasgor-nuget.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                    [
                        'name' => 'Nasi Capcay',
                        'description' => 'Nasi putih dengan tumis aneka sayuran segar, bakso, dan kuah kental gurih bergizi.',
                        'price' => 27000,
                        'image_url' => '/images/menu/nasi-capcay.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => true,
                        'max_spicy_level' => 6,
                    ],
                ]
            ],
            [
                'name' => 'Minuman',
                'slug' => 'minuman',
                'icon' => 'CupSoda',
                'sort_order' => 5,
                'menus' => [
                    [
                        'name' => 'Es Teh Tawar',
                        'description' => 'Teh dingin tawar segar alami, pas buat netralisir pedas.',
                        'price' => 2000,
                        'size_prices' => ['K' => 2000, 'J' => 3000, 'SJ' => 5000],
                        'image_url' => '/images/menu/es-teh.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Teh Manis',
                        'description' => 'Es teh manis segar pelepas dahaga pedas.',
                        'price' => 3000,
                        'size_prices' => ['K' => 3000, 'J' => 5000, 'SJ' => 7000],
                        'image_url' => '/images/menu/es-teh.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Cao',
                        'description' => 'Cincau hitam kenyal dingin dengan sirup manis segar.',
                        'price' => 4000,
                        'size_prices' => ['K' => 4000, 'J' => 6000],
                        'image_url' => '/images/menu/es-cao.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Sirup',
                        'description' => 'Es sirup manis segar pelepas dahaga.',
                        'price' => 3000,
                        'size_prices' => ['K' => 3000, 'J' => 5000, 'SJ' => 7000],
                        'image_url' => '/images/menu/es-sirup.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Nutrisari',
                        'description' => 'Minuman sari buah jeruk dingin menyegarkan.',
                        'price' => 4000,
                        'size_prices' => ['K' => 4000, 'J' => 6000, 'SJ' => 8000],
                        'image_url' => '/images/menu/es-nutrisari.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Milo',
                        'description' => 'Cokelat Milo dingin kental dan manis creamy favorit semua kalangan.',
                        'price' => 8000,
                        'size_prices' => ['K' => 8000, 'J' => 10000, 'SJ' => 12000],
                        'image_url' => '/images/menu/es-milo.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Jeruk Manis',
                        'description' => 'Perasan jeruk asli segar manis dingin.',
                        'price' => 6000,
                        'size_prices' => ['K' => 6000, 'J' => 8000, 'SJ' => 10000],
                        'image_url' => '/images/menu/es-jeruk-manis.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Jeruk Nipis',
                        'description' => 'Jeruk nipis peras asam manis super segar penawar rasa pedas.',
                        'price' => 6000,
                        'size_prices' => ['K' => 6000, 'J' => 8000, 'SJ' => 10000],
                        'image_url' => '/images/menu/es-jeruk-nipis.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Soda Gembira',
                        'description' => 'Minuman soda merah berpadu susu kental manis dingin yang bikin gembira.',
                        'price' => 12000,
                        'image_url' => '/images/menu/es-soda-gembira.webp',
                        'is_best_seller' => true,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                    [
                        'name' => 'Es Mega Mendung',
                        'description' => 'Minuman cola dingin berpadu dengan susu kental manis gurih legit.',
                        'price' => 12000,
                        'image_url' => '/images/menu/es-mega-mendung.webp',
                        'is_best_seller' => false,
                        'is_spicy_customizable' => false,
                        'max_spicy_level' => 0,
                    ],
                ]
            ]
        ];

        foreach ($categories as $catData) {
            $menus = $catData['menus'];
            unset($catData['menus']);
            
            $category = Category::updateOrCreate(
                ['slug' => $catData['slug']],
                $catData
            );

            foreach ($menus as $menuData) {
                Menu::updateOrCreate(
                    ['slug' => Str::slug($menuData['name'])],
                    array_merge($menuData, [
                        'category_id' => $category->id,
                        'slug' => Str::slug($menuData['name']),
                        'is_available' => true,
                        'is_spicy_customizable' => $menuData['is_spicy_customizable'] ?? true,
                    ])
                );
            }
        }
    }
}
