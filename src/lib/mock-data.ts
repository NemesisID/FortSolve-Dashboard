// Mock data untuk dashboard FortSolve

export type TransactionType = 'Pendapatan' | 'Pengeluaran';
export type PaymentMethod = 'Tunai' | 'QRIS' | 'Transfer' | 'E-wallet';
export type TransactionCategory = 
  // Pendapatan
  | 'Penjualan Produk' 
  | 'Penjualan Jasa' 
  | 'Pendapatan Lain'
  // Pengeluaran
  | 'Pembelian Bahan' 
  | 'Operasional' 
  | 'Gaji' 
  | 'Utilitas' 
  | 'Transportasi'
  | 'Perlengkapan'
  | 'Lain-lain';

export interface Transaction {
  id: string;
  tipe: TransactionType;
  kategori: TransactionCategory;
  tanggal: string;
  deskripsi: string;
  pihak: string; // Toko/Supplier untuk Pengeluaran, Pelanggan untuk Pendapatan
  items: string;
  total: number;
  tanggalInput: string;
  waktuInput: string;
  metodeBayar: PaymentMethod;
  catatan?: string;
}

export const mockTransactions: Transaction[] = [
  // Pendapatan
  {
    id: 'TRX-001',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-23',
    deskripsi: 'Penjualan Paket Furniture Premium',
    pihak: 'PT Mitra Sejahtera',
    items: 'Meja Kantor, Kursi Kerja, Lemari Arsip',
    total: 15500000,
    tanggalInput: '2025-10-23',
    waktuInput: '16:30',
    metodeBayar: 'Transfer',
    catatan: 'Pembayaran DP 50%'
  },
  {
    id: 'TRX-002',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Jasa',
    tanggal: '2025-10-23',
    deskripsi: 'Jasa Konsultasi Bisnis',
    pihak: 'CV Berkah Mandiri',
    items: 'Konsultasi Manajemen - 4 Sesi',
    total: 3000000,
    tanggalInput: '2025-10-23',
    waktuInput: '14:15',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-003',
    tipe: 'Pengeluaran',
    kategori: 'Pembelian Bahan',
    tanggal: '2025-10-23',
    deskripsi: 'Beli Bahan Baku Produksi',
    pihak: 'Toko Bangunan Jaya',
    items: 'Kayu Jati, Paku, Cat, Vernis',
    total: 2750000,
    tanggalInput: '2025-10-23',
    waktuInput: '10:30',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-004',
    tipe: 'Pengeluaran',
    kategori: 'Operasional',
    tanggal: '2025-10-23',
    deskripsi: 'Makan Siang Tim',
    pihak: 'Warung Makan Sederhana',
    items: 'Nasi Goreng (5), Teh Manis (5)',
    total: 175000,
    tanggalInput: '2025-10-23',
    waktuInput: '12:15',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-005',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-22',
    deskripsi: 'Penjualan Retail',
    pihak: 'Ibu Sari - Pelanggan',
    items: 'Rak Buku, Meja Belajar',
    total: 4200000,
    tanggalInput: '2025-10-22',
    waktuInput: '15:20',
    metodeBayar: 'QRIS'
  },
  {
    id: 'TRX-006',
    tipe: 'Pengeluaran',
    kategori: 'Utilitas',
    tanggal: '2025-10-22',
    deskripsi: 'Bayar Listrik & Air',
    pihak: 'PLN & PDAM',
    items: 'Token Listrik, Tagihan Air',
    total: 850000,
    tanggalInput: '2025-10-22',
    waktuInput: '19:45',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-007',
    tipe: 'Pengeluaran',
    kategori: 'Perlengkapan',
    tanggal: '2025-10-22',
    deskripsi: 'Beli Peralatan Kantor',
    pihak: 'Toko ATK Pandawa',
    items: 'Kertas A4, Tinta Printer, Stapler, Pensil',
    total: 450000,
    tanggalInput: '2025-10-22',
    waktuInput: '16:20',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-008',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-21',
    deskripsi: 'Penjualan Online - Marketplace',
    pihak: 'Tokopedia Order #8821',
    items: 'Kursi Lipat (3), Meja Laptop (2)',
    total: 2450000,
    tanggalInput: '2025-10-21',
    waktuInput: '18:30',
    metodeBayar: 'E-wallet'
  },
  {
    id: 'TRX-009',
    tipe: 'Pengeluaran',
    kategori: 'Transportasi',
    tanggal: '2025-10-21',
    deskripsi: 'Biaya Pengiriman Produk',
    pihak: 'JNE Express',
    items: 'Ongkir ke Jakarta (5 paket)',
    total: 350000,
    tanggalInput: '2025-10-21',
    waktuInput: '15:00',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-010',
    tipe: 'Pengeluaran',
    kategori: 'Pembelian Bahan',
    tanggal: '2025-10-20',
    deskripsi: 'Beli Bahan Pendukung',
    pihak: 'Toko Bangunan Jaya',
    items: 'Paku, Kawat, Palu, Sekrup',
    total: 285000,
    tanggalInput: '2025-10-20',
    waktuInput: '09:15',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-011',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Jasa',
    tanggal: '2025-10-20',
    deskripsi: 'Jasa Desain Interior',
    pihak: 'Pak Budi - Klien',
    items: 'Desain Ruang Tamu & Kamar',
    total: 5500000,
    tanggalInput: '2025-10-20',
    waktuInput: '14:30',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-012',
    tipe: 'Pengeluaran',
    kategori: 'Operasional',
    tanggal: '2025-10-19',
    deskripsi: 'Snack Meeting Client',
    pihak: 'Toko Kue Manis',
    items: 'Kue, Snack Box, Minuman',
    total: 420000,
    tanggalInput: '2025-10-19',
    waktuInput: '13:45',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-013',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-19',
    deskripsi: 'Penjualan Grosir',
    pihak: 'Toko Furniture Sejahtera',
    items: 'Kursi Plastik (50), Meja Lipat (20)',
    total: 8750000,
    tanggalInput: '2025-10-19',
    waktuInput: '18:20',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-014',
    tipe: 'Pengeluaran',
    kategori: 'Gaji',
    tanggal: '2025-10-18',
    deskripsi: 'Gaji Karyawan Periode 1-15 Okt',
    pihak: 'Karyawan (5 orang)',
    items: 'Gaji + Tunjangan',
    total: 12500000,
    tanggalInput: '2025-10-18',
    waktuInput: '12:00',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-015',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-18',
    deskripsi: 'Penjualan Custom Order',
    pihak: 'Ibu Rina - Pelanggan',
    items: 'Lemari Custom, Rak TV',
    total: 9200000,
    tanggalInput: '2025-10-18',
    waktuInput: '20:15',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-016',
    tipe: 'Pengeluaran',
    kategori: 'Perlengkapan',
    tanggal: '2025-10-17',
    deskripsi: 'Beli Peralatan Produksi',
    pihak: 'Toko Mesin Jaya',
    items: 'Bor Listrik, Gergaji, Amplas',
    total: 1580000,
    tanggalInput: '2025-10-17',
    waktuInput: '14:50',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-017',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-17',
    deskripsi: 'Penjualan ke Kantor',
    pihak: 'PT Digital Nusantara',
    items: 'Meja Meeting (1), Kursi Rapat (12)',
    total: 18500000,
    tanggalInput: '2025-10-17',
    waktuInput: '16:30',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-018',
    tipe: 'Pengeluaran',
    kategori: 'Pembelian Bahan',
    tanggal: '2025-10-16',
    deskripsi: 'Bahan Baku Bulk',
    pihak: 'Supplier Kayu Sentosa',
    items: 'Kayu Mahoni, Triplek, MDF',
    total: 5150000,
    tanggalInput: '2025-10-16',
    waktuInput: '11:00',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-019',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-16',
    deskripsi: 'Penjualan Retail Harian',
    pihak: 'Walk-in Customer',
    items: 'Kursi Taman (4), Meja Lipat (2)',
    total: 3200000,
    tanggalInput: '2025-10-16',
    waktuInput: '17:00',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-020',
    tipe: 'Pengeluaran',
    kategori: 'Operasional',
    tanggal: '2025-10-15',
    deskripsi: 'Keperluan Kantor',
    pihak: 'Indomaret',
    items: 'Air Mineral, Tissue, Sabun Cuci',
    total: 195000,
    tanggalInput: '2025-10-15',
    waktuInput: '17:45',
    metodeBayar: 'E-wallet'
  },
  {
    id: 'TRX-021',
    tipe: 'Pendapatan',
    kategori: 'Pendapatan Lain',
    tanggal: '2025-10-15',
    deskripsi: 'Sewa Workshop',
    pihak: 'Pak Ahmad - Penyewa',
    items: 'Sewa Ruang untuk Event',
    total: 2500000,
    tanggalInput: '2025-10-15',
    waktuInput: '10:20',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-022',
    tipe: 'Pengeluaran',
    kategori: 'Operasional',
    tanggal: '2025-10-14',
    deskripsi: 'Konsumsi Karyawan',
    pihak: 'Catering Berkah',
    items: 'Makan Siang - 5 Porsi x 6 Hari',
    total: 480000,
    tanggalInput: '2025-10-14',
    waktuInput: '19:00',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-023',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-14',
    deskripsi: 'Penjualan via WhatsApp',
    pihak: 'Bu Dewi - Reseller',
    items: 'Rak Sepatu (10), Lemari Baju Portable (5)',
    total: 6750000,
    tanggalInput: '2025-10-14',
    waktuInput: '12:30',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-024',
    tipe: 'Pengeluaran',
    kategori: 'Perlengkapan',
    tanggal: '2025-10-13',
    deskripsi: 'Peralatan IT Kantor',
    pihak: 'Toko Komputer Maju',
    items: 'Mouse Wireless, Flashdisk 32GB',
    total: 375000,
    tanggalInput: '2025-10-13',
    waktuInput: '15:15',
    metodeBayar: 'QRIS'
  },
  {
    id: 'TRX-025',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Jasa',
    tanggal: '2025-10-13',
    deskripsi: 'Jasa Renovasi Furniture',
    pihak: 'Pak Hendra - Klien',
    items: 'Cat Ulang & Perbaikan Lemari',
    total: 1800000,
    tanggalInput: '2025-10-13',
    waktuInput: '20:30',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-026',
    tipe: 'Pengeluaran',
    kategori: 'Transportasi',
    tanggal: '2025-10-12',
    deskripsi: 'BBM & Tol Pengiriman',
    pihak: 'SPBU Pertamina',
    items: 'Bensin, Tol Jakarta-Bandung',
    total: 420000,
    tanggalInput: '2025-10-12',
    waktuInput: '14:00',
    metodeBayar: 'Tunai'
  },
  {
    id: 'TRX-027',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-12',
    deskripsi: 'Order Instagram',
    pihak: '@furniturekece',
    items: 'Meja Rias, Kursi Rias, Cermin',
    total: 7200000,
    tanggalInput: '2025-10-12',
    waktuInput: '19:45',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-028',
    tipe: 'Pengeluaran',
    kategori: 'Pembelian Bahan',
    tanggal: '2025-10-11',
    deskripsi: 'Cat & Finishing',
    pihak: 'Toko Cat Rainbow',
    items: 'Cat Duco, Kuas, Thinner, Amplas',
    total: 840000,
    tanggalInput: '2025-10-11',
    waktuInput: '10:45',
    metodeBayar: 'Transfer'
  },
  {
    id: 'TRX-029',
    tipe: 'Pendapatan',
    kategori: 'Penjualan Produk',
    tanggal: '2025-10-11',
    deskripsi: 'Penjualan Export',
    pihak: 'Importir Malaysia',
    items: 'Furniture Set - 20 Unit',
    total: 45000000,
    tanggalInput: '2025-10-11',
    waktuInput: '18:50',
    metodeBayar: 'Transfer',
    catatan: 'Pembayaran 30% DP'
  },
  {
    id: 'TRX-030',
    tipe: 'Pengeluaran',
    kategori: 'Lain-lain',
    tanggal: '2025-10-10',
    deskripsi: 'Perbaikan Atap Workshop',
    pihak: 'Tukang Bangunan Pak Anto',
    items: 'Material & Upah',
    total: 2500000,
    tanggalInput: '2025-10-10',
    waktuInput: '16:20',
    metodeBayar: 'Tunai'
  }
];

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount).replace('IDR', 'Rp');
};

export const formatDate = (dateString: string, format: 'DD/MM/YYYY' | 'YYYY-MM-DD' = 'DD/MM/YYYY'): string => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return format === 'DD/MM/YYYY' ? `${day}/${month}/${year}` : `${year}-${month}-${day}`;
};
