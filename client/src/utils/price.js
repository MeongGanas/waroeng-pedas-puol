// Label ukuran gelas minuman
export const SIZE_LABELS = {
  K: 'Kecil',
  J: 'Jumbo',
  SJ: 'Super Jumbo',
};

// Daftar ukuran yang tersedia untuk menu ini, urut dari terkecil.
export function getSizeOptions(menu) {
  const sizes = menu?.size_prices;
  if (!sizes || typeof sizes !== 'object') return [];
  return Object.entries(sizes)
    .map(([id, price]) => ({ id, label: SIZE_LABELS[id] || id, price: Number(price) }))
    .sort((a, b) => a.price - b.price);
}

export function hasSizes(menu) {
  return getSizeOptions(menu).length > 0;
}

// Harga satuan sesuai ukuran; menu tanpa ukuran memakai harga dasar.
export function getUnitPrice(menu, size) {
  const sizes = menu?.size_prices;
  if (size && sizes && sizes[size] != null) return Number(sizes[size]);
  return Number(menu?.price || 0);
}

export const formatRupiah = (value) => `Rp ${Number(value || 0).toLocaleString('id-ID')}`;
