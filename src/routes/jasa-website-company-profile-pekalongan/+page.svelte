<script lang="ts">
  import LocalServicePage from '$lib/components/LocalServicePage.svelte';
</script>

<LocalServicePage
  slug="jasa-website-company-profile-pekalongan"
  seoTitle="Jasa Website Company Profile Pekalongan | Profil Perusahaan & Instansi | Svralabs"
  seoDescription="Jasa bikin website company profile di Pekalongan untuk CV, PT, kontraktor, sekolah, klinik, dan konsultan. Desain kredibel, SEO siap indeks, dan struktur halaman rapi."
  serviceName="Jasa Website Company Profile Pekalongan"
  serviceType="Corporate Website Development"
  eyebrow="Company Profile · B2B, Sekolah & Instansi"
  headlinePrefix="Jasa Website Company Profile Pekalongan yang"
  headlineAccent="Menaikkan Kredibilitas."
  subtitle="Saat calon klien, vendor, atau panitia tender mencari nama perusahaan Anda di Google, pastikan mereka menemukan website resmi yang rapi, informatif, dan mudah dihubungi."
  waText="Halo Svralabs, saya ingin konsultasi pembuatan website company profile di Pekalongan."
  featuresTitle="Struktur Halaman Company Profile yang Efektif"
  featuresSubtitle="Dirancang agar pengambil keputusan bisa menangkap legalitas, portofolio, dan layanan utama Anda dalam sekali baca."
  features={[
    {
      icon: 'badge',
      title: 'Profil, Visi & Legalitas',
      desc: 'Sajikan sejarah singkat, bidang usaha, area layanan, serta informasi resmi perusahaan secara jelas dan mudah dipindai.'
    },
    {
      icon: 'folder_special',
      title: 'Showcase Portofolio & Proyek',
      desc: 'Tampilkan dokumentasi proyek terdahulu lengkap dengan galeri gambar tajam agar calon klien yakin dengan pengalaman Anda.'
    },
    {
      icon: 'design_services',
      title: 'Halaman Layanan Terpisah',
      desc: 'Pisahkan layanan utama ke halaman berbeda supaya masing-masing mudah ditemukan lewat pencarian Google yang spesifik.'
    },
    {
      icon: 'devices',
      title: 'Responsif Desktop & Mobile',
      desc: 'Tetap terlihat rapi saat dipresentasikan di layar laptop ruang rapat maupun dibuka lewat ponsel di lapangan.'
    },
    {
      icon: 'search',
      title: 'Meta, Sitemap & Schema Resmi',
      desc: 'Dilengkapi canonical URL, sitemap.xml otomatis, dan structured data organisasi/bisnis lokal untuk visibilitas pencarian.'
    },
    {
      icon: 'contact_phone',
      title: 'Akses Kontak & Peta Lokasi',
      desc: 'Integrasi tombol WhatsApp, email resmi, alamat lengkap, dan tautan Google Maps agar proses penawaran berjalan cepat.'
    }
  ]}
  showcaseSlugs={[
    'arunika-nusantara',
    'serambi-properti',
    'sma-kartika',
    'senyum-dental',
    'vortex-padel',
    'tennis-plaza'
  ]}
  showcaseTitle="Contoh Website Profil & Lembaga di Katalog Kami"
  showcaseDesc="Berbagai pendekatan desain mulai dari ekspedisi, properti, sekolah, klinik gigi, hingga klub olahraga yang siap disesuaikan."
  processTitle="Alur Pengerjaan Company Profile"
  processSteps={[
    {
      num: '01',
      title: 'Pengumpulan Materi Profil',
      desc: 'Kirim company profile PDF lama (jika ada), logo, foto proyek/tim, dan daftar layanan yang ingin ditonjolkan.'
    },
    {
      num: '02',
      title: 'Arsitektur Informasi & Copy',
      desc: 'Menyusun urutan section dan halaman supaya pesan bisnis terasa profesional, ringkas, dan tidak bertele-tele.'
    },
    {
      num: '03',
      title: 'Desain & Optimasi Teknis',
      desc: 'Implementasi responsif, kompresi aset gambar ke WebP, pemasangan schema, serta uji tampilan di berbagai perangkat.'
    },
    {
      num: '04',
      title: 'Go-Live & Setup Pencarian',
      desc: 'Penghubungan ke domain resmi perusahaan, pendaftaran sitemap di Google Search Console, dan dukungan pascarilis.'
    }
  ]}
  faqs={[
    {
      q: 'Berapa lama waktu pengerjaan website company profile?',
      a: 'Durasi bergantung pada jumlah halaman dan kesiapan materi teks/foto. Estimasi waktu yang lebih pasti akan kami berikan di awal setelah melihat ringkasan kebutuhan Anda lewat WhatsApp.'
    },
    {
      q: 'Apakah bisa memindahkan isi dari company profile PDF?',
      a: 'Bisa. Anda cukup mengirimkan file PDF atau poin-poin utama layanan; kami bantu merapikan struktur bahasanya agar nyaman dibaca di layar web.'
    },
    {
      q: 'Apakah website mendukung domain .co.id atau .sch.id?',
      a: 'Ya, website dapat dihubungkan ke domain .com, .id, .co.id, maupun .sch.id sesuai dokumen persyaratan resmi penyedia domain.'
    },
    {
      q: 'Apakah tersedia halaman khusus untuk tiap cabang atau layanan?',
      a: 'Tersedia. Struktur SvelteKit yang kami pakai memudahkan penambahan halaman layanan baru atau artikel edukasi seiring berkembangnya perusahaan.'
    }
  ]}
  siblingLink={{
    href: '/software-house-pekalongan',
    label: 'Software House Pekalongan',
    desc: 'Selain website profil perusahaan, butuh sistem internal, dashboard laporan, atau aplikasi web kustom? Lihat layanan software engineering.'
  }}
/>
