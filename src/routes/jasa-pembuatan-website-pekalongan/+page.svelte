<script lang="ts">
  import LocalServicePage from '$lib/components/LocalServicePage.svelte';
</script>

<LocalServicePage
  slug="jasa-pembuatan-website-pekalongan"
  seoTitle="Jasa Pembuatan Website Pekalongan | Company Profile & Web Kustom | Svralabs"
  seoDescription="Jasa pembuatan website di Pekalongan untuk UMKM, company profile, sekolah, klinik, dan toko. Desain responsif, cepat diakses di HP, SEO teknis siap indeks, dan konsultasi gratis."
  serviceName="Jasa Pembuatan Website Pekalongan"
  serviceType="Web Development"
  eyebrow="Web Development · Pekalongan & Batang"
  headlinePrefix="Jasa Pembuatan Website Pekalongan yang"
  headlineAccent="Siap Cari Pelanggan."
  subtitle="Kami adalah web developer di Pekalongan yang mengerjakan jasa buat website company profile, katalog produk, profil sekolah, klinik, hingga aplikasi web kustom. Bikin web dengan kode bersih, cepat di HP, dan langsung siap terhubung ke WhatsApp."
  waText="Halo Svralabs, saya ingin konsultasi jasa pembuatan website di Pekalongan."
  featuresTitle="Jenis Website yang Kami Kerjakan"
  featuresSubtitle="Dirancang menyesuaikan kebutuhan usaha lokal seperti batik, konveksi, kuliner, properti, jasa, dan instansi di Pekalongan maupun luar kota."
  features={[
    {
      icon: 'apartment',
      title: 'Website Company Profile',
      desc: 'Tampilan resmi untuk perusahaan, konveksi, distributor, atau studio jasa agar lebih dipercaya saat penawaran ke klien baru.'
    },
    {
      icon: 'storefront',
      title: 'Katalog Produk & UMKM',
      desc: 'Tampilkan koleksi produk batik, pakaian, rental, atau menu restoran dengan tombol pesan langsung ke WhatsApp tanpa alur checkout rumit.'
    },
    {
      icon: 'school',
      title: 'Website Sekolah & Klinik',
      desc: 'Portal informasi publik untuk sekolah, pendaftaran SPMB, jadwal praktik klinik, serta profil layanan kesehatan.'
    },
    {
      icon: 'bolt',
      title: 'Cepat & Responsif di HP',
      desc: 'Dibangun dengan arsitektur web modern (SvelteKit & optimasi WebP) supaya halaman ringan diakses dari jaringan seluler.'
    },
    {
      icon: 'search',
      title: 'SEO Teknis Siap Indeks',
      desc: 'Setiap halaman dilengkapi meta tag unik, canonical URL, sitemap.xml otomatis, dan structured data LocalBusiness / Service.'
    },
    {
      icon: 'terminal',
      title: 'Bisa Berkembang ke Sistem',
      desc: 'Jika bisnis makin ramai, website bisa langsung dihubungkan ke sistem kasir POS, stok gudang, booking jadwal, atau dashboard admin.'
    }
  ]}
  showcaseSlugs={[
    'arunika-nusantara',
    'sma-kartika',
    'serambi-properti',
    'kirana-rental',
    'senyum-dental',
    'vortex-padel'
  ]}
  showcaseTitle="Contoh Website yang Bisa Langsung Dicoba"
  showcaseDesc="Seluruh demo di bawah ini aktif di browser dan menampilkan struktur visual, tipografi, serta responsivitas yang kami terapkan."
  processTitle="Alur Pengerjaan Website"
  processSteps={[
    {
      num: '01',
      title: 'Diskusi & Pemetaan',
      desc: 'Kirim contoh referensi, profil usaha, dan tujuan website lewat WhatsApp. Kami bantu susun struktur halaman yang relevan.'
    },
    {
      num: '02',
      title: 'Rancang Tampilan',
      desc: 'Kami susun tata letak, warna brand, dan alur pesan utama agar pengunjung cepat paham layanan dan cara menghubungi Anda.'
    },
    {
      num: '03',
      title: 'Development & Uji Mobile',
      desc: 'Website dikerjakan, dioptimalkan gambarnya, dan dites di ukuran layar ponsel maupun desktop sebelum rilis.'
    },
    {
      num: '04',
      title: 'Rilis Domain & Serah Terima',
      desc: 'Bantu hubungkan ke domain pribadi, setup sitemap serta panduan pendaftaran Google Search Console, plus dukungan pascarilis.'
    }
  ]}
  faqs={[
    {
      q: 'Apakah Svralabs melayani klien di luar Kota Pekalongan?',
      a: 'Ya. Basis kami di Pekalongan sehingga bisa diskusi langsung untuk area Kota Pekalongan, Kabupaten Pekalongan, Kajen, dan Batang. Untuk luar kota, seluruh konsultasi dan revisi berjalan lancar secara daring.'
    },
    {
      q: 'Apakah website sudah siap masuk Google?',
      a: 'Dari sisi teknis sudah disiapkan: struktur HTML semantik, title & meta description unik, canonical URL, sitemap.xml, robots.txt, serta schema LocalBusiness. Setelah rilis, kami bantu langkah verifikasi dan submit ke Google Search Console.'
    },
    {
      q: 'Berapa biaya jasa buat website di Pekalongan?',
      a: 'Untuk landing page dan company profile, estimasi menyesuaikan jumlah halaman serta kebutuhan fitur seperti booking atau integrasi WhatsApp. Untuk sistem web kustom sekali bayar, proyek dimulai dari Rp 3,5 jt.'
    },
    {
      q: 'Apa bedanya website company profile dengan sistem web kustom?',
      a: 'Website company profile berfokus memperkenalkan profil bisnis, layanan, dan portofolio ke calon pelanggan. Sistem web kustom menambahkan fitur operasional seperti kasir POS, manajemen stok, booking, atau login staf.'
    }
  ]}
  siblingLink={{
    href: '/jasa-landing-page-pekalongan',
    label: 'Jasa Landing Page Pekalongan',
    desc: 'Butuh halaman tunggal fokus konversi untuk promo produk atau iklan Meta/Google Ads? Cek layanan khusus landing page.'
  }}
/>
