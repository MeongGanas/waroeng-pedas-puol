// Pilihan nasi untuk menu Penyetan (harga sama)
export const RICE_OPTIONS = [
  { id: 'Nasi Putih', label: 'Nasi Putih', desc: 'Nasi putih pulen hangat' },
  { id: 'Nasi Daun Jeruk', label: 'Nasi Daun Jeruk', desc: 'Nasi gurih wangi daun jeruk' },
];

export const DEFAULT_RICE = RICE_OPTIONS[0].id;

// Menu yang bisa pilih jenis nasi: semua menu di kategori Penyetan
export function hasRiceOption(menu) {
  return menu?.category?.slug === 'penyetan';
}
