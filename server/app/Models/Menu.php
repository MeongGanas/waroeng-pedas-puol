<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Menu extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'price',
        'size_prices',
        'image_url',
        'is_spicy_customizable',
        'max_spicy_level',
        'is_best_seller',
        'is_available',
    ];

    protected $casts = [
        'price' => 'float',
        'size_prices' => 'array',
        'is_spicy_customizable' => 'boolean',
        'is_best_seller' => 'boolean',
        'is_available' => 'boolean',
        'max_spicy_level' => 'integer',
    ];

    /**
     * Harga satuan sesuai ukuran (K / J / SJ). Menu tanpa pilihan ukuran
     * memakai harga dasar.
     */
    public function priceForSize(?string $size): float
    {
        $sizes = $this->size_prices ?? [];
        if ($size !== null && isset($sizes[$size])) {
            return (float) $sizes[$size];
        }

        return (float) $this->price;
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}

