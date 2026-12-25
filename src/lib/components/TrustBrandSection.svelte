<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { sectionLayeredParallax, isReducedMotion } from '$lib/actions/gsapParallax';

  let trustRoot: HTMLElement;
  let headlineEl: HTMLElement;

  const clientLedger = [
    {
      index: '01',
      name: 'Puskesmas Wonokerto',
      sector: 'Rekam Medis Digital & Antrean Poli',
      status: 'Klien Aktif',
      isLiveClient: true,
      impact: 'Cari berkas pasien < 2 menit',
      slug: 'puskesmas-wonokerto',
      image: '/puskesmas wonokerto/Tangkapan Layar 2026-08-07 pukul 22.04.52.webp',
      imgW: 3600,
      imgH: 2066,
      location: 'Pekalongan',
    },
    {
      index: '02',
      name: 'Toko Konveksi Wonopringgo',
      sector: 'Kasir Grosir & Stok Multi-Gudang',
      status: 'Klien Aktif',
      isLiveClient: true,
      impact: '1.400+ yard kain terlacak',
      slug: 'pos-wonopringgo',
      image: '/toko konveksi wonopringgo/Tangkapan Layar 2026-08-09 pukul 00.24.23.webp',
      imgW: 2880,
      imgH: 1800,
      location: 'Wonopringgo',
    },
    {
      index: '03',
      name: 'Toko Kopi Seruni',
      sector: 'Kasir Cepat & Hitung Modal Resep',
      status: 'Live Demo',
      isLiveClient: false,
      impact: 'Rekap shift kasir langsung cocok',
      slug: 'kopi-seruni',
      image: '/projects/kopi-seruni/pos-screen.webp',
      imgW: 2880,
      imgH: 1342,
      location: 'F&B Demo',
    },
    {
      index: '04',
      name: 'Warmindo Garwo',
      sector: 'Catat Nota Belanja dari Foto AI',
      status: 'Live Demo',
      isLiveClient: false,
      impact: 'Rekap belanja tanpa ketik ulang',
      slug: 'purchasing-garwo',
      image: '/projects/purchasing-garwo/dashboard-screen.webp',
      imgW: 2880,
      imgH: 1342,
      location: 'Purchasing Demo',
    },
    {
      index: '05',
      name: 'Svra Laundry Solutions',
      sector: 'Lacak Cucian QR & Info WhatsApp',
      status: 'Live Demo',
      isLiveClient: false,
      impact: 'Pelanggan pantau cucian mandiri',
      slug: 'laundry',
      image: '/projects/laundry/dashboard-screen.webp',
      imgW: 2880,
      imgH: 1342,
      location: 'Jasa Demo',
    },
  ];

  onMount(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const words = headlineEl ? headlineEl.querySelectorAll('.ledger-word') : [];
      const clientCountEl = trustRoot.querySelector('.ledger-count-clients');
      const demoCountEl = trustRoot.querySelector('.ledger-count-demos');

      // Stage initial hidden states inside JS only (SSR stays 100% visible)
      gsap.set('.ledger-kicker', { opacity: 0, y: 14 });
      gsap.set('.ledger-kicker-rule', { scaleX: 0, transformOrigin: 'left center' });
      if (words.length > 0) gsap.set(words, { opacity: 0, yPercent: 115 });
      gsap.set('.ledger-desc', { opacity: 0, y: 18 });
      gsap.set('.ledger-counters', { opacity: 0, y: 24, scale: 0.95 });
      gsap.set('.ledger-card-shell', { opacity: 0, y: 44, scale: 0.98 });
      gsap.set('.ledger-row', { opacity: 0, x: -28 });
      gsap.set('.ledger-thumb-img', { scale: 1.18, opacity: 0 });
      gsap.set('.ledger-status-badge', { opacity: 0, scale: 0.82 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'ledger-entrance',
          trigger: trustRoot,
          start: 'top 72%',
          toggleActions: 'play none none none',
          once: true,
        },
        defaults: { ease: 'power3.out' },
        onStart: () => {
          if (clientCountEl) clientCountEl.textContent = '00';
          if (demoCountEl) demoCountEl.textContent = '00';
        },
      });

      // 1. Eyebrow pill & hairline rule draw-in
      tl.to('.ledger-kicker', { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' }, 0);
      tl.to('.ledger-kicker-rule', { scaleX: 1, duration: 0.55, clearProps: 'transform' }, 0.08);

      // 2. Masked kinetic word reveal on headline
      if (words.length > 0) {
        tl.to(
          words,
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.72,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      // 3. Subtitle fade & rise
      tl.to('.ledger-desc', { opacity: 1, y: 0, duration: 0.52, clearProps: 'transform,opacity' }, 0.34);

      // 4. Counter strip rise + tabular count-up (00 -> 02 / 00 -> 03)
      tl.to(
        '.ledger-counters',
        { opacity: 1, y: 0, scale: 1, duration: 0.62, ease: 'back.out(1.4)', clearProps: 'transform,opacity' },
        0.24
      );

      const cState = { clients: 0, demos: 0 };
      if (clientCountEl || demoCountEl) {
        tl.to(
          cState,
          {
            clients: 2,
            demos: 3,
            duration: 0.75,
            ease: 'power2.out',
            onUpdate: () => {
              if (clientCountEl) clientCountEl.textContent = String(Math.round(cState.clients)).padStart(2, '0');
              if (demoCountEl) demoCountEl.textContent = String(Math.round(cState.demos)).padStart(2, '0');
            },
          },
          0.32
        );
      }

      // 5. Ledger card shell lift
      tl.to(
        '.ledger-card-shell',
        { opacity: 1, y: 0, scale: 1, duration: 0.68, clearProps: 'transform,opacity' },
        0.34
      );

      // 6. Staggered row glide + thumbnail settle + status badge pop
      tl.to(
        '.ledger-row',
        {
          opacity: 1,
          x: 0,
          duration: 0.58,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.46
      );

      tl.to(
        '.ledger-thumb-img',
        {
          scale: 1,
          opacity: 1,
          duration: 0.62,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.52
      );

      tl.to(
        '.ledger-status-badge',
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          stagger: 0.09,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
        },
        0.60
      );
    }, trustRoot);

    return () => ctx.revert();
  });
</script>

<!-- Editorial Client Ledger with Layered Parallax & Choreographed Scroll Entrance -->
<section
  bind:this={trustRoot}
  use:sectionLayeredParallax={{ bgSpeed: 0.35, contentSpeed: 0.14, fgSpeed: -0.22 }}
  aria-labelledby="ledger-heading"
  class="w-full relative z-20 bg-surface border-y border-border-hairline overflow-hidden"
>
  <div class="section-depth-stage max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">

    <!-- Asymmetric Editorial Header -->
    <div data-depth="content" class="ledger-header grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end pb-8 md:pb-10">
      <div class="lg:col-span-7">
        <div class="flex items-center gap-2.5 mb-3">
          <span class="ledger-kicker inline-flex items-center gap-2 bg-surface-container border border-border-hairline rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">
            <span class="ledger-kicker-rule w-4 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
            Rekam Jejak · 01–05
          </span>
        </div>
        <h2
          id="ledger-heading"
          bind:this={headlineEl}
          class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight leading-[1.08]"
        >
          <span class="inline-block overflow-hidden align-top"><span class="ledger-word inline-block">Sistem</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="ledger-word inline-block">yang</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="ledger-word inline-block">dipakai</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="ledger-word inline-block">di</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="ledger-word inline-block">lapangan,</span></span>
          <span class="inline-block overflow-hidden align-top pr-1"><span class="ledger-word inline-block italic font-light text-primary">bukan</span></span>
          <span class="inline-block overflow-hidden align-top pr-1"><span class="ledger-word inline-block italic font-light text-primary">sekadar</span></span>
          <span class="inline-block overflow-hidden align-top pr-1.5"><span class="ledger-word inline-block italic font-light text-primary">pajangan.</span></span>
        </h2>
        <p class="ledger-desc font-body-md text-sm text-text-muted mt-3 max-w-xl leading-relaxed">
          Dua instalasi aktif di Pekalongan dan tiga aplikasi siap coba langsung di browser.
        </p>
      </div>

      <!-- Factual Tabular Counter Strip -->
      <div class="ledger-counters lg:col-span-5 flex flex-wrap sm:flex-nowrap items-stretch rounded-2xl overflow-hidden border border-border-hairline bg-surface-container-low shadow-xs">
        <div class="flex-1 px-5 py-4 border-r border-border-hairline">
          <p class="ledger-count-clients font-mono text-2xl md:text-3xl font-bold text-on-surface tabular-nums leading-none">02</p>
          <p class="font-mono text-[11px] uppercase tracking-wider text-text-muted mt-1.5">Klien Aktif</p>
        </div>
        <div class="flex-1 px-5 py-4 border-r border-border-hairline">
          <p class="ledger-count-demos font-mono text-2xl md:text-3xl font-bold text-primary tabular-nums leading-none">03</p>
          <p class="font-mono text-[11px] uppercase tracking-wider text-text-muted mt-1.5">Live Demo</p>
        </div>
        <a
          href="/portfolio"
          class="flex items-center justify-center gap-1.5 px-5 py-4 text-xs font-label-bold uppercase tracking-wider text-on-surface hover:bg-primary hover:text-white transition-colors duration-200 whitespace-nowrap"
        >
          <span>20 Karya</span>
          <span class="material-symbols-outlined text-[15px]">north_east</span>
        </a>
      </div>
    </div>

    <!-- Column Labels & 5 Ruled Rows Inside Soft Card (wrapped separately from data-depth parallax) -->
    <div data-depth="foreground">
      <div class="ledger-card-shell rounded-[24px] border border-border-hairline bg-white overflow-hidden shadow-[0_12px_36px_-12px_rgba(15,23,42,0.06)]">
      <div class="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border-hairline bg-surface-container-low font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
        <div class="col-span-1">No</div>
        <div class="col-span-5">Instansi / Produk &amp; Lingkup</div>
        <div class="col-span-2">Status</div>
        <div class="col-span-3">Catatan Operasional</div>
        <div class="col-span-1 text-right">Buka</div>
      </div>

      <div class="divide-y divide-border-hairline">
        {#each clientLedger as item (item.slug)}
          <a
            href="/project/{item.slug}"
            class="ledger-row group relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center px-5 py-4 md:py-5 bg-white hover:bg-surface-container-low transition-colors duration-200"
          >
            <!-- Animated Left Emerald Accent on Hover -->
            <span
              aria-hidden="true"
              class="absolute inset-y-0 left-0 w-[3px] bg-primary scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-250"
            ></span>

            <!-- Index -->
            <div class="hidden md:block col-span-1 font-mono text-sm font-bold text-text-muted/70 group-hover:text-primary tabular-nums transition-colors">
              {item.index}
            </div>

            <!-- Thumbnail + Client Name + Sector -->
            <div class="md:col-span-5 flex items-center gap-4 min-w-0">
              <div class="hidden sm:block w-24 shrink-0 aspect-[16/10] rounded-xl border border-border-hairline bg-surface-container overflow-hidden">
                <img
                  src={item.image}
                  alt={`Preview ${item.name}`}
                  width={item.imgW}
                  height={item.imgH}
                  loading="lazy"
                  decoding="async"
                  class="ledger-thumb-img w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-300"
                />
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2 md:hidden mb-1">
                  <span class="font-mono text-[11px] font-bold text-primary tabular-nums">{item.index}</span>
                  <span class="font-mono text-[11px] uppercase tracking-wider text-text-muted">{item.location}</span>
                </div>
                <h3 class="font-headline-md text-base md:text-[17px] font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug truncate">
                  {item.name}
                </h3>
                <p class="font-body-md text-xs text-text-muted mt-0.5 truncate">
                  {item.sector}
                </p>
              </div>
            </div>

            <!-- Status Badge (Cohesive Pill, NO Pulse Dot) -->
            <div class="md:col-span-2 flex items-center">
              {#if item.isLiveClient}
                <span class="ledger-status-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary font-mono text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap">
                  {item.status}
                </span>
              {:else}
                <span class="ledger-status-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border-hairline bg-surface-container-low text-on-surface font-mono text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap">
                  {item.status}
                </span>
              {/if}
            </div>

            <!-- Operational Note -->
            <div class="md:col-span-3 font-body-md text-xs sm:text-[13px] text-on-surface-variant font-medium">
              {item.impact}
            </div>

            <!-- Action Arrow -->
            <div class="hidden md:flex col-span-1 justify-end">
              <span class="w-9 h-9 rounded-full border border-border-hairline group-hover:border-primary group-hover:bg-primary group-hover:text-white text-on-surface flex items-center justify-center transition-colors duration-200">
                <span class="material-symbols-outlined text-[16px] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform">north_east</span>
              </span>
            </div>
          </a>
        {/each}
      </div>
      </div>
    </div>

  </div>
</section>
