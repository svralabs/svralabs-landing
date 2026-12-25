<script lang="ts">
  import LocalServicePage from '$lib/components/LocalServicePage.svelte';
</script>

<LocalServicePage
  slug="software-house-pekalongan"
  seoTitle="Software House Pekalongan | Jasa Pembuatan Aplikasi Web & Custom Software | Svralabs"
  seoDescription="Software house di Pekalongan untuk jasa pembuatan aplikasi web, custom software operasional, sistem kasir POS, rekam medis EMR, hingga website bisnis. Sekali bayar hak milik penuh."
  serviceName="Software House Pekalongan"
  serviceType="Custom Software Development"
  eyebrow="Software Engineering · Pekalongan & Karesidenan"
  headlinePrefix="Software House Pekalongan untuk"
  headlineAccent="Sistem yang Benar-Benar Dipakai."
  subtitle="Bukan sekadar membuat tampilan bagus, kami merancang dan membangun aplikasi web, custom software operasional, sistem gudang, hingga rekam medis klinik yang menyesuaikan SOP asli tim Anda di Kota dan Kabupaten Pekalongan."
  waText="Halo Svralabs, saya ingin diskusi pembuatan custom software atau aplikasi web di Pekalongan."
  featuresTitle="Ruang Lingkup Pengembangan Perangkat Lunak"
  featuresSubtitle="Cocok untuk pemilik bisnis, klinik, sekolah, dan distributor yang alur kerjanya tidak muat di aplikasi template pasaran."
  features={[
    {
      icon: 'code',
      title: 'Custom Web Application',
      desc: 'Dibangun mengikuti alur kerja harian tim Anda, mulai dari pencatatan pesanan, produksi, persetujuan, sampai laporan akhir.'
    },
    {
      icon: 'database',
      title: 'Database & Hak Akses Aman',
      desc: 'Pemisahan peran admin, staf gudang, kasir, dan owner dengan pencatatan transaksi atomik agar data tidak bentrok.'
    },
    {
      icon: 'medical_services',
      title: 'Sistem Klinik & Rekam Medis',
      desc: 'Pengalaman implementasi sistem pendaftaran pasien dan rekam medis elektronik (EMR) di jaringan intranet lokal.'
    },
    {
      icon: 'warehouse',
      title: 'POS Grosir & Multi-Gudang',
      desc: 'Mendukung konversi satuan bertingkat, harga berbeda per pelanggan grosir, dan mutasi stok antar cabang.'
    },
    {
      icon: 'web',
      title: 'Website & Landing Page Terpadu',
      desc: 'Satu tim untuk membangun website profil bisnis sekaligus menyambungkannya ke dashboard operasional internal.'
    },
    {
      icon: 'verified_user',
      title: 'Hak Milik Penuh & Pendampingan',
      desc: 'Pada proyek kustom sekali bayar, sistem dan database diserahkan penuh kepada klien beserta pelatihan tim.'
    }
  ]}
  showcaseSlugs={[
    'puskesmas-wonokerto',
    'pos-wonopringgo',
    'kopi-seruni',
    'laundry',
    'nadi-ops',
    'sedia-analytics'
  ]}
  showcaseTitle="Portofolio Sistem & Aplikasi Web Svralabs"
  showcaseDesc="Gabungan dua sistem klien aktif di Pekalongan dan katalog live demo yang dapat diuji langsung di browser."
  processTitle="Cara Kerja Tim Svralabs"
  processSteps={[
    {
      num: '01',
      title: 'Audit Alur Manual',
      desc: 'Kami pelajari cara kerja tim sekarang, dari form kertas, spreadsheet, hingga titik paling sering terjadi selisih atau antre.'
    },
    {
      num: '02',
      title: 'Spesifikasi & Estimasi Jelas',
      desc: 'Menyusun daftar modul, batasan fitur, serta biaya proyek sebelum pengembangan dimulai tanpa biaya tersembunyi.'
    },
    {
      num: '03',
      title: 'Pengembangan Bertahap',
      desc: 'Setiap modul bisa diuji langsung di browser agar masukan staf lapangan langsung masuk sebelum rilis penuh.'
    },
    {
      num: '04',
      title: 'Deploy & Pelatihan Staf',
      desc: 'Pemasangan di server pilihan (cloud atau intranet lokal), pelatihan operator, dan dukungan perbaikan pascarilis.'
    }
  ]}
  faqs={[
    {
      q: 'Apa bedanya software house dengan jasa buat website biasa?',
      a: 'Jasa website biasa berfokus pada halaman informasi atau promosi. Software house merancang alur data, database, hak akses pengguna, laporan operasional, sekaligus tetap bisa mengerjakan website company profile dan landing page.'
    },
    {
      q: 'Apakah bisa diskusi tatap muka di area Pekalongan?',
      a: 'Bisa. Basis kami di Perum BRD Residence, Pringrejo, Pekalongan Barat, sehingga mudah dijadwalkan pertemuan untuk area Kota Pekalongan, Kabupaten Pekalongan, Kajen, Batang, hingga Pemalang dan Tegal.'
    },
    {
      q: 'Berapa kisaran biaya pembuatan custom software?',
      a: 'Proyek sistem kustom sekali bayar di Svralabs dimulai dari Rp 3,5 jt per proyek sesuai kompleksitas modul, jumlah peran pengguna, dan integrasi perangkat yang dibutuhkan.'
    },
    {
      q: 'Apakah source code dan database menjadi milik klien?',
      a: 'Untuk proyek kustom sekali bayar, hak guna penuh sistem dan database menjadi milik klien tanpa biaya sewa bulanan wajib dari Svralabs.'
    }
  ]}
  siblingLink={{
    href: '/jasa-pembuatan-website-pekalongan',
    label: 'Jasa Pembuatan Website Pekalongan',
    desc: 'Jika saat ini kebutuhan Anda masih berupa website company profile atau katalog produk, lihat layanan web development.'
  }}
/>
