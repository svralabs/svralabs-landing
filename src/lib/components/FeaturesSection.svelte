<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { magneticButton, sectionLayeredParallax, isReducedMotion } from '$lib/actions/gsapParallax';

  if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  let fiturRoot: HTMLElement;
  let headlineEl: HTMLElement;

  const outlets = [
    { name: 'Cabang Pusat', status: 'Sinkron', amount: 'Rp 4,2 jt' },
    { name: 'Wonopringgo', status: 'Sinkron', amount: 'Rp 6,8 jt' },
    { name: 'Outlet Batang', status: 'Offline queue', amount: 'Rp 1,9 jt' }
  ];

  const stockAlerts = [
    { item: 'Biji Kopi Arabica', pct: 22, label: 'Sisa 2 kg', warn: true },
    { item: 'Kain Twill Chino', pct: 68, label: '420 yd', warn: false },
    { item: 'Cup 16oz Sablon', pct: 38, label: 'Sisa 190 pcs', warn: true }
  ];

  const topProducts = [
    { label: 'Kopi Aren', pct: 92 },
    { label: 'Chino Slim', pct: 76 },
    { label: 'Matcha', pct: 61 },
    { label: 'Express 3j', pct: 84 },
    { label: 'Croissant', pct: 49 }
  ];

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onMount(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const words = headlineEl ? headlineEl.querySelectorAll('.fitur-word') : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: fiturRoot,
          start: 'top 76%',
          toggleActions: 'play none none none',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.fitur-kicker', { opacity: 0, y: 14, duration: 0.45, clearProps: 'transform,opacity' }, 0);

      if (words.length > 0) {
        tl.from(
          words,
          { opacity: 0, yPercent: 112, duration: 0.72, stagger: 0.04, clearProps: 'transform,opacity' },
          0.08
        );
      }

      tl.from('.fitur-desc', { opacity: 0, y: 16, duration: 0.55, clearProps: 'transform,opacity' }, 0.28);

      tl.from(
        '.bento-card',
        { opacity: 0, y: 36, scale: 0.97, duration: 0.7, stagger: 0.09, clearProps: 'transform,opacity' },
        0.34
      );

      tl.from(
        '.bento-bar-fill',
        { scaleX: 0, transformOrigin: 'left center', duration: 0.7, stagger: 0.08, clearProps: 'transform' },
        0.58
      );

      tl.from(
        '.bento-spark-bar',
        { scaleY: 0, transformOrigin: 'bottom center', duration: 0.65, stagger: 0.06, ease: 'back.out(1.4)', clearProps: 'transform' },
        0.64
      );

      tl.from('.fitur-cta-wrap', { opacity: 0, y: 18, duration: 0.55, clearProps: 'transform,opacity' }, 0.72);
    }, fiturRoot);

    return () => ctx.revert();
  });
</script>

<section
  id="fitur"
  bind:this={fiturRoot}
  use:sectionLayeredParallax={{ bgSpeed: 0.4, contentSpeed: 0.14, fgSpeed: -0.22 }}
  class="w-full relative flex flex-col justify-center items-center py-16 md:py-24 bg-surface-container-low border-y border-border-hairline overflow-hidden"
>
  <div data-depth="bg" class="absolute inset-0 z-0 pointer-events-none opacity-30">
    <div class="absolute top-12 right-1/4 w-96 h-96 glow-orb-primary rounded-full"></div>
    <div class="absolute bottom-8 left-16 w-80 h-80 glow-orb-primary-fixed rounded-full"></div>
  </div>

  <div class="section-depth-stage relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-gutter">

    <!-- Asymmetric Editorial Header -->
    <div data-depth="content" class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
      <div class="max-w-2xl">
        <div class="fitur-kicker flex items-center gap-3 mb-4">
          <span class="w-7 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
          <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-primary font-semibold">
            Masalah &amp; Solusi · Bento
          </span>
        </div>
        <h2
          bind:this={headlineEl}
          class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight leading-[1.1]"
        >
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">Masih</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">pusing</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">urus</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">stok</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">hilang</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="fitur-word inline-block">dan</span></span>
          <span class="inline-block overflow-hidden align-top pr-1"><span class="fitur-word inline-block italic font-light text-primary">antrean</span></span>
          <span class="inline-block overflow-hidden align-top pr-1.5"><span class="fitur-word inline-block italic font-light text-primary">panjang?</span></span>
        </h2>
      </div>
      <p class="fitur-desc text-text-muted font-body-md text-sm max-w-sm leading-relaxed">
        Kami beresin masalah yang paling sering kejadian: stok nggak cocok, laporan telat, dan antrean numpuk. Satu per satu sampai rapi.
      </p>
    </div>

    <!-- Asymmetric Editorial Bento Grid (zero cookie-cutter 4-column card soup) -->
    <div data-depth="foreground" class="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">

      <!-- Bento 1 (Dominant Dark Forest Anchor, 7 cols): POS Multi-Cabang -->
      <article class="bento-card bento-dark-card lg:col-span-7 rounded-[28px] bg-gradient-to-br from-[#0e1f18] via-[#10261d] to-[#0a1712] text-white p-6 sm:p-8 border border-emerald-500/20 shadow-[0_24px_55px_-18px_rgba(6,24,18,0.45)] flex flex-col justify-between gap-7">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="max-w-md">
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300 font-semibold">01 · Kasir Multi-Cabang</span>
            <h3 class="font-headline-md text-2xl sm:text-[28px] font-semibold text-white mt-2 leading-tight">
              Tetap jualan meski internet putus.
            </h3>
            <p class="font-body-md text-sm text-emerald-100/75 mt-3 leading-relaxed">
              Kelola transaksi kasir online maupun offline. Saat sinyal kembali normal, seluruh nota otomatis sinkron di satu layar owner.
            </p>
          </div>
          <span class="w-11 h-11 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[22px]">storefront</span>
          </span>
        </div>

        <!-- Mini Operational Sync Panel (real UI anchor) -->
        <div class="rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2.5" aria-hidden="true">
          <div class="flex items-center justify-between text-[11px] font-mono text-emerald-200/70 pb-2 border-b border-white/10">
            <span>STATUS CABANG · ILUSTRASI</span>
            <span class="text-emerald-300">3/3 Terhubung</span>
          </div>
          {#each outlets as outlet}
            <div class="flex items-center justify-between text-xs gap-3 py-1">
              <span class="font-medium text-white truncate">{outlet.name}</span>
              <span class="font-mono text-[11px] text-emerald-300/85 shrink-0">{outlet.status}</span>
              <span class="font-mono text-xs text-white font-semibold tabular-nums shrink-0">{outlet.amount}</span>
            </div>
          {/each}
        </div>
      </article>

      <!-- Bento 2 (5 cols): Manajemen Stok Otomatis -->
      <article class="bento-card lg:col-span-5 rounded-[28px] bg-surface-container border border-border-hairline p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs hover:-translate-y-1 transition-transform duration-300">
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">02 · Kontrol Stok</span>
            <span class="w-10 h-10 rounded-xl bg-white border border-border-hairline text-primary flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">inventory_2</span>
            </span>
          </div>
          <h3 class="font-headline-md text-xl sm:text-2xl font-semibold text-on-surface leading-snug">
            Peringatan stok sebelum rak kosong.
          </h3>
          <p class="font-body-md text-sm text-text-muted mt-2.5 leading-relaxed">
            Lacak bahan baku dan barang jadi dengan notifikasi belanja otomatis saat jumlah menyentuh batas minimum.
          </p>
        </div>

        <!-- Mini Threshold Bars -->
        <div class="rounded-2xl bg-white border border-border-hairline p-4 space-y-3" aria-hidden="true">
          {#each stockAlerts as s}
            <div>
              <div class="flex justify-between text-[11px] mb-1">
                <span class="font-medium text-on-surface">{s.item}</span>
                <span class="font-mono {s.warn ? 'text-amber-700 font-semibold' : 'text-primary'}">{s.label}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  class="bento-bar-fill h-full rounded-full {s.warn ? 'bg-amber-500' : 'bg-primary'}"
                  style="width: {s.pct}%;"
                ></div>
              </div>
            </div>
          {/each}
        </div>
      </article>

      <!-- Bento 3 (5 cols): Digitalisasi Alur Bisnis -->
      <article class="bento-card lg:col-span-5 rounded-[28px] bg-white border border-border-hairline p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs hover:-translate-y-1 transition-transform duration-300">
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">03 · Satu Alur Data</span>
            <span class="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">cloud_sync</span>
            </span>
          </div>
          <h3 class="font-headline-md text-xl sm:text-2xl font-semibold text-on-surface leading-snug">
            Dari meja kasir langsung jadi laporan laba.
          </h3>
          <p class="font-body-md text-sm text-text-muted mt-2.5 leading-relaxed">
            Tidak ada lagi salin-tempel angka antar buku nota, spreadsheet, dan chat admin setiap malam.
          </p>
        </div>

        <!-- 3-Step Flow Connector -->
        <div class="flex items-center justify-between gap-2 pt-3 border-t border-border-hairline" aria-hidden="true">
          <div class="flex-1 rounded-xl bg-surface-container-low border border-border-hairline px-3 py-2.5 text-center">
            <p class="font-mono text-[11px] font-bold text-on-surface">Kasir</p>
          </div>
          <span class="material-symbols-outlined text-primary text-[16px] shrink-0">arrow_forward</span>
          <div class="flex-1 rounded-xl bg-surface-container-low border border-border-hairline px-3 py-2.5 text-center">
            <p class="font-mono text-[11px] font-bold text-on-surface">Stok</p>
          </div>
          <span class="material-symbols-outlined text-primary text-[16px] shrink-0">arrow_forward</span>
          <div class="flex-1 rounded-xl bg-primary text-on-primary px-3 py-2.5 text-center">
            <p class="font-mono text-[11px] font-bold">Laba</p>
          </div>
        </div>
      </article>

      <!-- Bento 4 (7 cols): Analisa Produk & Omzet -->
      <article class="bento-card lg:col-span-7 rounded-[28px] bg-white border border-border-hairline p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 shadow-xs hover:-translate-y-1 transition-transform duration-300">
        <div class="max-w-sm">
          <div class="flex items-center gap-2.5 mb-4">
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">04 · Analisa Produk</span>
          </div>
          <h3 class="font-headline-md text-xl sm:text-2xl font-semibold text-on-surface leading-snug">
            Tahu produk mana yang benar-benar untung.
          </h3>
          <p class="font-body-md text-sm text-text-muted mt-2.5 leading-relaxed">
            Baca tren produk terlaris dan jam tersibuk langsung dari riwayat transaksi untuk menentukan restok dan promo lebih akurat.
          </p>
        </div>

        <!-- Mini Rising Sparkline Chart -->
        <div class="w-full sm:w-64 rounded-2xl bg-surface-container-low border border-border-hairline p-4 shrink-0" aria-hidden="true">
          <p class="font-mono text-[11px] text-text-muted mb-3">ILUSTRASI PERFORMA ITEM</p>
          <div class="flex items-end justify-between gap-2 h-24">
            {#each topProducts as p}
              <div class="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
                <div class="w-full flex-1 flex items-end">
                  <div
                    class="bento-spark-bar w-full rounded-t-md {p.pct >= 84 ? 'bg-primary' : 'bg-primary/40'}"
                    style="height: {p.pct}%;"
                  ></div>
                </div>
                <span class="text-[10px] text-text-muted truncate w-full text-center">{p.label.split(' ')[0]}</span>
              </div>
            {/each}
          </div>
        </div>
      </article>

    </div>

    <!-- Centered Bottom CTA -->
    <div class="fitur-cta-wrap mt-10 flex justify-center">
      <button
        use:magneticButton={{ strength: 14 }}
        onclick={() => scrollTo('kontak')}
        class="bg-on-surface hover:bg-primary hover:text-on-primary text-surface font-label-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg cursor-pointer inline-flex items-center gap-2 group"
      >
        <span>Konsultasi Kebutuhan Usaha</span>
        <span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </button>
    </div>

  </div>
</section>
