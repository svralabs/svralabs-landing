<script lang="ts">
  import LocalServicePage from '$lib/components/LocalServicePage.svelte';
</script>

<LocalServicePage
  slug="jasa-aplikasi-kasir-pekalongan"
  seoTitle="Jasa Aplikasi Kasir POS Pekalongan | Kafe, Toko & Laundry | Svralabs"
  seoDescription="Jasa pembuatan aplikasi kasir POS dan manajemen stok di Pekalongan untuk kafe, toko ritel, konveksi, dan laundry. Cetak struk thermal Bluetooth, scan barcode, laporan otomatis."
  serviceName="Jasa Aplikasi Kasir POS Pekalongan"
  serviceType="Point of Sale Software"
  eyebrow="Sistem Kasir POS · Pekalongan & Karesidenan"
  headlinePrefix="Jasa Aplikasi Kasir Pekalongan yang"
  headlineAccent="Bikin Stok & Kas Rapi."
  subtitle="Solusi aplikasi kasir toko, kasir kafe, konveksi grosir, dan kasir laundry di Kota Pekalongan serta Karesidenan Pekalongan. Bisa pilih siap pakai bulanan atau bangun sistem kustom sekali bayar sesuai alur kerja tim Anda."
  waText="Halo Svralabs, saya ingin konsultasi aplikasi kasir POS untuk usaha saya di Pekalongan."
  featuresTitle="Fitur Utama Sistem Kasir & Operasional"
  featuresSubtitle="Dirancang agar kasir baru cepat paham di layar transaksi, sementara owner tetap punya kontrol stok dan laporan harian."
  features={[
    {
      icon: 'point_of_sale',
      title: 'Transaksi Cepat & Barcode',
      desc: 'Mendukung scan barcode, pembayaran tunai, QRIS, maupun transfer tanpa perlu mencatat ulang di buku kas.'
    },
    {
      icon: 'print',
      title: 'Cetak Struk Thermal Bluetooth',
      desc: 'Kompatibel dengan printer thermal untuk kebutuhan meja kasir kafe, toko ritel, dan loket laundry.'
    },
    {
      icon: 'inventory_2',
      title: 'Potong Stok & Satuan Bertingkat',
      desc: 'Setiap transaksi otomatis mengurangi stok barang atau bahan baku, termasuk konversi roll, yard, meter, lusin, atau kg.'
    },
    {
      icon: 'storefront',
      title: 'Multi-Cabang & Multi-Gudang',
      desc: 'Pantau omzet harian, mutasi barang antar gudang, dan performa tiap outlet dari satu dashboard terpusat.'
    },
    {
      icon: 'shield',
      title: 'Hak Akses Kasir, Manajer & Owner',
      desc: 'Pisahkan menu transaksi kasir dari laporan laba/rugi dan riwayat pembatalan nota supaya lebih aman.'
    },
    {
      icon: 'monitoring',
      title: 'Rekap Shift & Ekspor Laporan',
      desc: 'Pergantian shift lebih mudah dicocokkan dan laporan harian atau bulanan bisa diunduh kapan saja.'
    }
  ]}
  showcaseSlugs={[
    'pos-wonopringgo',
    'kopi-seruni',
    'laundry',
    'purchasing-garwo',
    'nadi-ops',
    'gudang-panel'
  ]}
  showcaseTitle="Contoh Sistem Kasir & Operasional dari Portofolio Kami"
  showcaseDesc="Gabungan implementasi klien aktif dan live demo interaktif yang bisa Anda coba langsung di browser."
  processTitle="Alur Penerapan Aplikasi Kasir"
  processSteps={[
    {
      num: '01',
      title: 'Pemetaan Alur Toko',
      desc: 'Ceritakan jenis usaha, jumlah kasir/cabang, serta kendala stok atau pencatatan harian saat ini lewat WhatsApp.'
    },
    {
      num: '02',
      title: 'Uji Demo & Penyesuaian',
      desc: 'Coba langsung demo yang paling dekat dengan alur Anda, lalu tentukan apakah cukup siap pakai atau butuh penyesuaian SOP.'
    },
    {
      num: '03',
      title: 'Setup Menu & Perangkat',
      desc: 'Bantu input daftar produk awal, pengaturan hak akses staf, hingga koneksi printer thermal dan scanner barcode.'
    },
    {
      num: '04',
      title: 'Pelatihan & Pendampingan',
      desc: 'Panduan pemakaian langsung untuk staf di area Pekalongan maupun daring, plus dukungan pascarilis sesuai paket.'
    }
  ]}
  faqs={[
    {
      q: 'Berapa biaya aplikasi kasir POS di Svralabs?',
      a: 'Untuk paket Solusi Siap Pakai (kasir, laundry, atau booking), biaya mulai Rp 499.000/bulan sudah termasuk perawatan server dan bantuan input produk awal. Untuk sistem kustom hak milik penuh sekali bayar, estimasi mulai Rp 3,5 jt per proyek menyesuaikan fitur.'
    },
    {
      q: 'Apakah harus membeli komputer mahal?',
      a: 'Tidak harus. Aplikasi berbasis web dapat dibuka lewat laptop, PC desktop, maupun tablet Android yang tersambung ke printer thermal Bluetooth.'
    },
    {
      q: 'Apakah cocok untuk toko konveksi dan grosir kain di Pekalongan?',
      a: 'Cocok. Kami sudah membangun sistem POS grosir dan inventaris tekstil yang mendukung satuan bertingkat (roll, yard, meter, lusin, kodi), harga grosir per pelanggan, serta kontrol multi-gudang.'
    },
    {
      q: 'Apakah data transaksi aman jika staf berganti?',
      a: 'Akses setiap pengguna dibedakan per peran (kasir, manajer, owner) sehingga kasir hanya dapat menginput transaksi tanpa mengubah laporan keuangan atau menghapus riwayat.'
    }
  ]}
  siblingLink={{
    href: '/jasa-pembuatan-website-pekalongan',
    label: 'Jasa Pembuatan Website Pekalongan',
    desc: 'Butuh website company profile atau katalog produk untuk melengkapi sistem kasir usaha Anda? Cek layanan web development.'
  }}
/>
