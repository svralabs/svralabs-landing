export interface Article {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  points: string[];
  takeaway: string;
  sections: { heading: string; body: string }[];
  relatedService: { href: string; label: string };
}

export const articles: Article[] = [
  {
    id: 'pos-cloud',
    slug: 'pos-cloud',
    category: 'Ritel & Kasir',
    readTime: '3 menit baca',
    publishedAt: '2026-12-01',
    title: '5 Tanda Toko Ritelmu Sudah Membutuhkan Sistem POS Cloud',
    excerpt: 'Hindari kebocoran kas dan kesalahan catat manual dengan beralih ke kasir terintegrasi.',
    image: '/blog/blog-1.webp',
    alt: 'Interior toko ritel modern yang menggunakan sistem kasir digital',
    points: [
      'Stok di rak dan catatan buku sering selisih setiap kali tutup bulan.',
      'Owner harus telepon atau minta foto laporan ke kasir kalau sedang berada di luar kota.',
      'Kasir masih menghitung diskon grosir atau kembalian secara manual saat antrean ramai.',
      'Barang kadaluarsa atau produk lambat laku menumpuk tanpa ketahuan di gudang.',
      'Pergantian shift kasir memakan waktu lama dan rawan salah hitung uang tunai di laci.'
    ],
    takeaway: 'Dengan kasir terintegrasi, setiap struk otomatis memotong stok dan merekap omzet harian langsung ke HP owner.',
    sections: [
      {
        heading: 'Kapan catatan manual mulai merugikan toko?',
        body: 'Pada fase awal, buku kas dan nota kertas cukup membantu. Namun begitu variasi SKU bertambah dan transaksi harian melewati puluhan struk, jeda antara penjualan dan pencatatan stok mulai memunculkan selisih yang sulit dilacak saat akhir bulan.'
      },
      {
        heading: 'Apa yang berubah setelah memakai POS cloud?',
        body: 'Setiap item yang discan otomatis memperbarui sisa stok, mencetak struk thermal, dan mencatat metode bayar (tunai, QRIS, transfer). Owner di Pekalongan maupun luar kota dapat memantau ringkasan omzet harian dari ponsel tanpa menunggu rekap manual.'
      }
    ],
    relatedService: {
      href: '/jasa-pembuatan-website-pekalongan',
      label: 'Lihat Layanan Website & Sistem Bisnis Pekalongan'
    }
  },
  {
    id: 'manajemen-fnb',
    slug: 'manajemen-fnb',
    category: 'F&B & Kafe',
    readTime: '4 menit baca',
    publishedAt: '2026-12-05',
    title: 'Pantau Omzet Cabang Kafe Tanpa Harus Keliling',
    excerpt: 'Cara menyatukan laporan penjualan harian dari banyak cabang ke satu layar.',
    image: '/blog/blog-2.webp',
    alt: 'Interior kedai kopi modern di Indonesia dengan operasional terdigitalisasi',
    points: [
      'Pisahkan tiket pesanan ke dapur makanan dan bar minuman secara otomatis agar pesanan tidak tertukar.',
      'Terapkan pemotongan stok bahan baku (biji kopi, susu, sirup) berdasarkan resep tiap menu yang terjual.',
      'Pantau perbandingan omzet dan jam tersibuk antar cabang dari satu layar utama.',
      'Gunakan rekap shift kasir digital untuk mengecek kesesuaian cash, QRIS, dan transfer bank.'
    ],
    takeaway: 'Kontrol bahan baku dan HPP yang presisi menjaga margin profit kafe tetap sehat meski cabang bertambah.',
    sections: [
      {
        heading: 'Tantangan umum saat membuka cabang kedua',
        body: 'Banyak pemilik kafe dan usaha F&B menghabiskan waktu berpindah lokasi hanya untuk mengambil rekapan kas dan mengecek bahan yang hampir habis. Tanpa standar pencatatan yang sama, perbandingan performa antar outlet menjadi tidak akurat.'
      },
      {
        heading: 'Kombinasi kasir terpusat dan website menu',
        body: 'Selain sistem kasir di meja bar, banyak kedai memadukannya dengan landing page profil dan katalog menu agar pelanggan baru mudah menemukan lokasi, jam buka, dan promo langsung dari pencarian Google.'
      }
    ],
    relatedService: {
      href: '/jasa-landing-page-pekalongan',
      label: 'Lihat Jasa Landing Page Pekalongan untuk Kafe & UMKM'
    }
  },
  {
    id: 'stok-gudang',
    slug: 'stok-gudang',
    category: 'Grosir & Gudang',
    readTime: '4 menit baca',
    publishedAt: '2026-12-10',
    title: 'Panduan Mengatur Stok Gudang Anti-Selisih',
    excerpt: 'Langkah praktis menerapkan barcode dan pencatatan mutasi stok di bisnis lokal.',
    image: '/blog/blog-3.webp',
    alt: 'Gudang distribusi dan penyimpanan stok barang UMKM',
    points: [
      'Catat konversi satuan bertingkat secara otomatis (misal dari roll/karung/dus ke meter/kilogram/pcs).',
      'Wajibkan surat jalan digital setiap kali ada mutasi barang antar gudang atau cabang.',
      'Atur peringatan otomatis saat stok bahan pokok menyentuh batas minimum sebelum kehabisan.',
      'Simpan foto bukti nota belanja masuk agar audit harga supplier lebih transparan.'
    ],
    takeaway: 'Pencatatan stok yang disiplin memangkas risiko barang hilang dan mempercepat proses audit opname mingguan.',
    sections: [
      {
        heading: 'Sumber selisih paling sering di bisnis tekstil dan grosir',
        body: 'Di sentra batik dan konveksi seperti Pekalongan, selisih stok paling sering terjadi akibat konversi satuan manual antara roll, yard, meter, lusin, dan kodi. Kesalahan kecil di satu nota cepat berlipat saat volume order naik.'
      },
      {
        heading: 'Mulai dari alur mutasi yang sederhana',
        body: 'Tidak perlu langsung mengubah seluruh operasional dalam sehari. Mulailah dari kode barang konsisten, pencatatan barang masuk dengan bukti nota, dan laporan stok minimum harian sebelum memperluas ke banyak gudang.'
      }
    ],
    relatedService: {
      href: '/jasa-pembuatan-website-pekalongan',
      label: 'Konsultasi Website & Sistem Inventaris Pekalongan'
    }
  }
];
