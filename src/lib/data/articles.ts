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
  },
  {
    id: 'biaya-website-landing-page-pekalongan',
    slug: 'biaya-website-landing-page-pekalongan',
    category: 'Website & SEO',
    readTime: '4 menit baca',
    publishedAt: '2026-12-25',
    title: 'Faktor yang Menentukan Biaya Pembuatan Website & Landing Page di Pekalongan',
    excerpt: 'Kenapa harga jasa website bisa sangat berbeda, dan apa saja yang perlu dipastikan sebelum memesan.',
    image: '/blog/blog-1.webp',
    alt: 'Perencanaan anggaran pembuatan website dan landing page bisnis di Pekalongan',
    points: [
      'Jumlah halaman & jenis fitur: landing page satu halaman jauh lebih ringkas dibanding website katalog atau sistem web dengan login admin.',
      'Domain dan hosting tahunan: pastikan sejak awal apakah penawaran sudah mencakup perpanjangan tahunan domain (.com/.id) atau terpisah.',
      'Optimasi kecepatan dan mobile: tampilan HP yang ringan dan gambar terkompresi sangat memengaruhi hasil iklan dan kenyamanan pembaca.',
      'Hak milik source code & akses: tanyakan apakah website bebas biaya langganan wajib setelah selesai dikerjakan.',
      'Kesiapan SEO dasar: struktur heading, meta title/description, sitemap.xml, dan verifikasi Google Search Console.'
    ],
    takeaway: 'Jangan hanya membandingkan harga paling murah; pastikan sejak awal siapa pemilik domain, apa saja fitur yang didapat, dan apakah ada dukungan setelah rilis.',
    sections: [
      {
        heading: 'Perbedaan ruang lingkup landing page, company profile, dan sistem web',
        body: 'Landing page berfokus pada satu penawaran dan mengarahkan klik langsung ke WhatsApp. Company profile menambahkan beberapa halaman seperti profil usaha, layanan, portofolio, dan kontak. Sementara sistem web kustom (seperti aplikasi kasir POS mulai Rp 3,5 jt per proyek) melibatkan database, hak akses staf, dan alur operasional harian.'
      },
      {
        heading: 'Biaya tersembunyi yang sering terlewat',
        body: 'Beberapa penawaran murah belum mencakup domain, sertifikat SSL, revisi tampilan, atau mengunci website pada biaya langganan tahunan tinggi. Di Svralabs, ruang lingkup dan estimasi biaya dijelaskan di awal lewat WhatsApp sesuai jumlah halaman dan fitur yang benar-benar dibutuhkan usaha Anda.'
      }
    ],
    relatedService: {
      href: '/jasa-pembuatan-website-pekalongan',
      label: 'Tanya Estimasi Jasa Pembuatan Website Pekalongan'
    }
  },
  {
    id: 'landing-page-vs-company-profile-umkm',
    slug: 'landing-page-vs-company-profile-umkm',
    category: 'Strategi Digital',
    readTime: '3 menit baca',
    publishedAt: '2026-12-25',
    title: 'Landing Page vs Website Company Profile: Mana yang Cocok untuk UMKM?',
    excerpt: 'Pilih format website yang tepat sesuai tujuan promosi supaya anggaran digital tidak terbuang.',
    image: '/blog/blog-2.webp',
    alt: 'Pemilik UMKM membandingkan kebutuhan landing page dan company profile',
    points: [
      'Pilih Landing Page jika menjalankan iklan Meta/Google Ads untuk satu promo, layanan unggulan, atau pendaftaran acara.',
      'Pilih Company Profile jika bisnis membutuhkan kredibilitas di mata klien korporat, dinas, sekolah, atau distributor besar.',
      'Keduanya bisa digabungkan: beranda resmi sebagai company profile, ditambah landing page terpisah untuk tiap layanan atau area kota.',
      'Untuk UMKM di Pekalongan yang baru mulai digitalisasi, tombol WhatsApp yang jelas lebih efektif daripada formulir panjang.'
    ],
    takeaway: 'Mulai dari format yang paling dekat dengan sumber pelanggan Anda sekarang, lalu kembangkan halaman layanan secara bertahap seiring pertumbuhan usaha.',
    sections: [
      {
        heading: 'Kapan landing page lebih efektif?',
        body: 'Ketika calon pembeli datang dari klik iklan atau bio Instagram, mereka butuh jawaban cepat: layanan apa yang dijual, berapa gambar contoh hasilnya, dan ke mana harus menghubungi. Halaman tunggal tanpa menu navigasi berlebihan membantu menjaga fokus hingga tombol WhatsApp.'
      },
      {
        heading: 'Kapan company profile lebih tepat?',
        body: 'Saat mengikuti pengadaan, menawarkan jasa B2B, atau membangun kepercayaan jangka panjang di pencarian Google, website multi-halaman memberi ruang lebih rapi untuk profil tim, portofolio proyek, halaman layanan per kebutuhan, dan artikel edukasi.'
      }
    ],
    relatedService: {
      href: '/jasa-landing-page-pekalongan',
      label: 'Lihat Jasa Landing Page Pekalongan'
    }
  }
];
