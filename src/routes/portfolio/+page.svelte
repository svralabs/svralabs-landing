<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import {
    portfolioItems,
    portfolioCategories,
    type PortfolioItem,
    type ProjectType
  } from '$lib/data/portfolio';
  import { codecuyCatalogItems } from '$lib/data/codecuyPortfolio';
  import { magneticButton, isReducedMotion } from '$lib/actions/gsapParallax';

  let pageRoot: HTMLElement;
  let activeScope = $state<ProjectType>('system');
  let selectedCategory = $state<string>('all');
  let searchQuery = $state<string>('');
  let portraitIds = $state<Record<string, boolean>>({});

  // Quick Preview Lightbox Modal state (Landing Page gallery)
  let previewProject = $state<PortfolioItem | null>(null);
  let previewSlideIndex = $state<number>(0);

  const systemItems = $derived(
    portfolioItems.filter((item) => item.projectType === 'system')
  );
  const landingItems = $derived([
    ...portfolioItems.filter((item) => item.projectType === 'landing-page'),
    ...codecuyCatalogItems
  ]);

  const landingCategories = $derived.by(() => {
    const seen = new Map<string, string>();
    for (const item of landingItems) {
      if (!seen.has(item.category)) {
        seen.set(item.category, item.categoryLabel);
      }
    }
    return [
      { id: 'all', label: 'Semua Desain' },
      ...Array.from(seen.entries()).map(([id, label]) => ({ id, label }))
    ];
  });

  const activeCategories = $derived(
    activeScope === 'system' ? portfolioCategories : landingCategories
  );

  const scopedItems = $derived(
    activeScope === 'system' ? systemItems : landingItems
  );

  const activeClientCount = $derived(
    systemItems.filter((item) => item.status === 'Klien Aktif').length
  );

  const clientLedger = [
    {
      index: '01',
      name: 'Puskesmas Wonokerto',
      sector: 'Rekam Medis EMR & Antrean Poli',
      slug: 'puskesmas-wonokerto',
      status: 'Klien Aktif',
      isLiveClient: true,
      image: '/puskesmas wonokerto/Tangkapan Layar 2026-08-07 pukul 22.04.52.webp'
    },
    {
      index: '02',
      name: 'Toko Konveksi Wonopringgo',
      sector: 'Kasir Grosir & Multi-Gudang',
      slug: 'pos-wonopringgo',
      status: 'Klien Aktif',
      isLiveClient: true,
      image: '/toko konveksi wonopringgo/Tangkapan Layar 2026-08-09 pukul 00.24.23.webp'
    },
    {
      index: '03',
      name: 'Toko Kopi Seruni',
      sector: 'POS F&B & Hitung Modal Resep',
      slug: 'kopi-seruni',
      status: 'Live Demo',
      isLiveClient: false,
      image: '/projects/kopi-seruni/pos-screen.webp'
    },
    {
      index: '04',
      name: 'Warmindo Garwo',
      sector: 'Catat Nota Belanja via Foto AI',
      slug: 'purchasing-garwo',
      status: 'Live Demo',
      isLiveClient: false,
      image: '/projects/purchasing-garwo/dashboard-screen.webp'
    },
    {
      index: '05',
      name: 'Svra Laundry Solutions',
      sector: 'Tracking QR & Status Cucian',
      slug: 'laundry',
      status: 'Live Demo',
      isLiveClient: false,
      image: '/projects/laundry/dashboard-screen.webp'
    }
  ];

  function syncUrl() {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('scope', activeScope === 'landing-page' ? 'landing' : 'system');
    if (selectedCategory && selectedCategory !== 'all') {
      url.searchParams.set('category', selectedCategory);
    } else {
      url.searchParams.delete('category');
    }
    window.history.replaceState({}, '', url.pathname + url.search);
  }

  function displayHostPath(demoUrl: string | undefined, fallbackSlug: string): string {
    if (!demoUrl) return `demo.svralabs.com/landing/${fallbackSlug}`;
    return demoUrl.replace(/^https?:\/\//, '');
  }

  function handleThumbLoad(id: string, event: Event) {
    const img = event.currentTarget as HTMLImageElement | null;
    if (!img) return;
    if (img.naturalHeight > img.naturalWidth && !portraitIds[id]) {
      portraitIds = { ...portraitIds, [id]: true };
    }
  }

  onMount(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const scopeParam = params.get('scope') || params.get('tab');
      const catParam = params.get('category');

      if (scopeParam === 'landing' || scopeParam === 'landing-page') {
        activeScope = 'landing-page';
      }

      if (catParam) {
        const belongsToLanding = landingItems.some((item) => item.category === catParam);
        if (belongsToLanding) {
          activeScope = 'landing-page';
        }
        selectedCategory = catParam;
      }

      if (!isReducedMotion()) {
        const ctx = gsap.context(() => {
          gsap.from('.pf-hero-enter', {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        }, pageRoot);
        return () => ctx.revert();
      }
    }
  });

  const filteredItems = $derived.by(() => {
    let items = scopedItems;

    if (selectedCategory === 'has-demo') {
      items = items.filter((item) => item.hasDemo);
    } else if (selectedCategory === 'has-case-study') {
      items = items.filter((item) => item.hasCaseStudy);
    } else if (selectedCategory !== 'all') {
      items = items.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.client.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.features.some((f) => f.toLowerCase().includes(q)) ||
          item.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    return items;
  });

  function switchScope(scope: ProjectType) {
    if (activeScope === scope) return;
    activeScope = scope;
    selectedCategory = 'all';
    searchQuery = '';
    syncUrl();
  }

  function selectCategory(catId: string) {
    selectedCategory = catId;
    syncUrl();
  }

  function clearFilters() {
    selectedCategory = 'all';
    searchQuery = '';
    syncUrl();
  }

  function openPreview(item: PortfolioItem, startIndex = 0) {
    previewProject = item;
    previewSlideIndex = startIndex;
  }

  function closePreview() {
    previewProject = null;
    previewSlideIndex = 0;
  }

  function nextSlide() {
    if (!previewProject || previewProject.gallery.length === 0) return;
    previewSlideIndex = (previewSlideIndex + 1) % previewProject.gallery.length;
  }

  function prevSlide() {
    if (!previewProject || previewProject.gallery.length === 0) return;
    previewSlideIndex =
      (previewSlideIndex - 1 + previewProject.gallery.length) %
      previewProject.gallery.length;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!previewProject) return;
    if (e.key === 'Escape') closePreview();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
  <title>Portofolio Website, Landing Page &amp; Sistem Bisnis Pekalongan | Svralabs</title>
  <meta name="description" content="Katalog portofolio jasa pembuatan website, landing page, sistem kasir POS, dan aplikasi web kustom dari Svralabs Pekalongan. Coba 165 live demo langsung di browser." />
  <meta property="og:title" content="Portofolio Website, Landing Page &amp; Sistem Bisnis Pekalongan | Svralabs" />
  <meta property="og:description" content="Jelajahi sistem operasional bisnis, website, landing page, dan 159+ live demo interaktif dari Svralabs Pekalongan." />
  <meta property="og:url" content="https://www.svralabs.com/portfolio" />
  <meta property="og:image" content="https://www.svralabs.com/logo.png" />
  <link rel="canonical" href="https://www.svralabs.com/portfolio" />
</svelte:head>

<div bind:this={pageRoot} class="bg-surface text-on-surface antialiased min-h-screen font-body-md selection:bg-primary-container selection:text-on-primary-container flex flex-col justify-between">

  <!-- Dedicated Navbar Header -->
  <header class="fixed left-1/2 -translate-x-1/2 w-[94%] max-w-7xl rounded-full border z-50 top-4 sm:top-5 bg-white/90 border-border-hairline shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-xl">
    <div class="flex justify-between items-center px-5 md:px-7 py-2.5 sm:py-3">
      <div class="flex items-center gap-3">
        <a class="flex items-center" href="/" aria-label="Beranda Svralabs">
          <img src="/logo.webp" alt="Svralabs" width="776" height="250" class="brand-logo h-6 md:h-7 w-auto object-contain" />
        </a>
        <span class="text-text-muted/40 hidden sm:inline">/</span>
        <span class="font-mono text-[11px] uppercase tracking-wider text-text-muted hidden sm:inline">Katalog · {systemItems.length + landingItems.length} Karya</span>
      </div>

      <div class="flex items-center gap-3 sm:gap-4">
        <a href="/" class="text-text-muted hover:text-on-surface text-xs sm:text-sm font-label-bold transition-colors hidden sm:inline-flex items-center gap-1">
          <span class="material-symbols-outlined text-[17px]">arrow_back</span>
          Beranda
        </a>
        <a
          use:magneticButton={{ strength: 12 }}
          href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20tertarik%20dengan%20portofolio%20sistem%20digital%20Anda"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-on-surface text-surface px-4 sm:px-5 py-2 rounded-full font-label-bold text-xs sm:text-sm hover:bg-primary hover:text-on-primary transition-colors duration-300 shadow-sm inline-flex items-center gap-1.5"
        >
          <span>Konsultasi</span>
          <span class="material-symbols-outlined text-[15px]">chat</span>
        </a>
      </div>
    </div>
  </header>

  <main class="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">

    <!-- Editorial Hero Header -->
    <div class="text-center max-w-4xl mx-auto mb-10 md:mb-12">
      <div class="pf-hero-enter inline-flex items-center gap-2.5 bg-surface-container border border-border-hairline px-4 py-1.5 rounded-full mb-5 select-none">
        <span class="w-4 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
        <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">
          Katalog Project &amp; Live Demo
        </span>
      </div>

      <h1 class="pf-hero-enter font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-4 tracking-tight leading-tight">
        Karya Nyata, <span class="italic font-light text-primary">Siap Kamu Coba</span>
      </h1>

      <p class="pf-hero-enter font-body-lg text-body-lg text-text-muted max-w-2xl mx-auto leading-relaxed mb-8">
        {#if activeScope === 'system'}
          Sistem operasional aktif di klien Pekalongan dan aplikasi demo yang bisa langsung dibuka di browser tanpa daftar akun.
        {:else}
          Koleksi website dan landing page lintas industri. Klik preview untuk lihat tiap layar, atau buka langsung versi live di browser.
        {/if}
      </p>

      <!-- Dual-Track Scope Switcher -->
      <div class="pf-hero-enter inline-flex p-1.5 rounded-full bg-surface-container border border-border-hairline shadow-xs mb-8 max-w-full overflow-x-auto">
        <button
          type="button"
          onclick={() => switchScope('system')}
          aria-pressed={activeScope === 'system'}
          class="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-label-bold transition-all duration-200 cursor-pointer whitespace-nowrap {activeScope === 'system' ? 'bg-primary text-on-primary shadow-sm' : 'text-text-muted hover:text-on-surface hover:bg-white/60'}"
        >
          <span class="material-symbols-outlined text-[18px]">developer_board</span>
          <span class="hidden sm:inline">Sistem &amp; Aplikasi Bisnis</span>
          <span class="sm:hidden">Sistem</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold {activeScope === 'system' ? 'bg-on-primary/15 text-on-primary' : 'bg-surface-container-high text-text-muted'}">
            {systemItems.length}
          </span>
        </button>

        <button
          type="button"
          onclick={() => switchScope('landing-page')}
          aria-pressed={activeScope === 'landing-page'}
          class="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-label-bold transition-all duration-200 cursor-pointer whitespace-nowrap {activeScope === 'landing-page' ? 'bg-primary text-on-primary shadow-sm' : 'text-text-muted hover:text-on-surface hover:bg-white/60'}"
        >
          <span class="material-symbols-outlined text-[18px]">web</span>
          <span class="hidden sm:inline">Website &amp; Landing Page</span>
          <span class="sm:hidden">Website &amp; Demo</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold {activeScope === 'landing-page' ? 'bg-on-primary/15 text-on-primary' : 'bg-surface-container-high text-text-muted'}">
            {landingItems.length}
          </span>
        </button>
      </div>

      <!-- Factual Metric Counter Bar -->
      <div class="pf-hero-enter max-w-3xl mx-auto pt-6 border-t border-border-hairline">
        {#if activeScope === 'system'}
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 sm:divide-x divide-border-hairline">
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-on-surface tabular-nums">{String(systemItems.length).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Project Sistem</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-primary tabular-nums">{String(activeClientCount).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Klien Aktif</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-on-surface tabular-nums">{String(systemItems.filter((p) => p.hasDemo).length).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Live Demo</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-primary tabular-nums">{String(systemItems.filter((p) => p.hasCaseStudy).length).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Detail Project</p>
            </div>
          </div>
        {:else}
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 sm:divide-x divide-border-hairline">
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-on-surface tabular-nums">{String(landingItems.length).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Website Live</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-primary tabular-nums">{String(landingItems.filter((p) => p.hasDemo).length).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">URL Aktif</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-on-surface tabular-nums">{String(Math.max(landingCategories.length - 1, 1)).padStart(2, '0')}</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">Kategori</p>
            </div>
            <div class="text-center sm:px-3">
              <p class="font-mono text-2xl sm:text-3xl font-bold text-primary">Web</p>
              <p class="font-mono text-[11px] text-text-muted uppercase tracking-wider mt-1">HP &amp; Desktop</p>
            </div>
          </div>
        {/if}
      </div>
    </div>

    <!-- Honest Client Ledger Strip (Track Sistem) / Live Hub Callout (Track Landing) -->
    {#if activeScope === 'system'}
      <section aria-labelledby="pf-ledger-title" class="mb-12 rounded-[24px] border border-border-hairline bg-white overflow-hidden shadow-xs">
        <div class="px-5 sm:px-6 py-4 border-b border-border-hairline bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 id="pf-ledger-title" class="font-headline-md text-base sm:text-lg font-semibold text-on-surface">
              Ringkasan Klien Aktif &amp; Demo Utama
            </h2>
            <p class="font-body-md text-xs text-text-muted mt-0.5">
              Dipisah jelas antara sistem yang sedang dipakai klien di lapangan dan aplikasi live demo.
            </p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="px-3 py-1 rounded-full bg-primary text-on-primary font-mono text-[11px] font-semibold">02 Klien Aktif</span>
            <span class="px-3 py-1 rounded-full border border-border-hairline bg-white text-on-surface font-mono text-[11px] font-semibold">03 Live Demo</span>
          </div>
        </div>

        <div class="divide-y divide-border-hairline">
          {#each clientLedger as row (row.slug)}
            <a
              href="/project/{row.slug}"
              class="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center px-5 sm:px-6 py-3.5 hover:bg-surface-container-low transition-colors duration-200"
            >
              <div class="hidden md:block col-span-1 font-mono text-xs font-bold text-text-muted group-hover:text-primary tabular-nums">{row.index}</div>
              <div class="md:col-span-6 flex items-center gap-3.5 min-w-0">
                <div class="hidden sm:block w-20 shrink-0 aspect-[16/10] rounded-lg border border-border-hairline bg-surface-container overflow-hidden">
                  <img
                    src={row.image}
                    alt={`Preview ${row.name}`}
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div class="min-w-0">
                  <p class="font-headline-md text-sm sm:text-base font-semibold text-on-surface group-hover:text-primary transition-colors truncate">{row.name}</p>
                  <p class="font-body-md text-xs text-text-muted truncate">{row.sector}</p>
                </div>
              </div>
              <div class="md:col-span-3 flex items-center">
                {#if row.isLiveClient}
                  <span class="px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-mono text-[11px] font-semibold uppercase tracking-wider">{row.status}</span>
                {:else}
                  <span class="px-2.5 py-0.5 rounded-full border border-border-hairline bg-surface-container-low text-on-surface font-mono text-[11px] font-semibold uppercase tracking-wider">{row.status}</span>
                {/if}
              </div>
              <div class="hidden md:flex col-span-2 justify-end items-center gap-1 text-xs font-label-bold text-text-muted group-hover:text-primary transition-colors">
                <span>Buka Detail</span>
                <span class="material-symbols-outlined text-[15px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">north_east</span>
              </div>
            </a>
          {/each}
        </div>
      </section>
    {:else}
      <div class="mb-10 bg-surface-container-low rounded-[24px] p-5 sm:p-6 border border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-start sm:items-center gap-3.5">
          <div class="w-10 h-10 rounded-xl bg-white border border-border-hairline flex items-center justify-center text-primary shrink-0">
            <span class="material-symbols-outlined text-[20px]">language</span>
          </div>
          <div>
            <h2 class="font-headline-md text-sm sm:text-base font-semibold text-on-surface">
              Semua Website Bisa Langsung Dicoba Online
            </h2>
            <p class="font-body-md text-xs text-text-muted mt-0.5">
              Buka galeri layar dari kartu di bawah, atau jelajahi semua demo di <span class="font-mono text-on-surface font-medium">demo.svralabs.com</span>.
            </p>
          </div>
        </div>
        <a
          href="https://demo.svralabs.com/landing"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-xs font-label-bold text-primary bg-white hover:bg-primary hover:text-on-primary border border-primary/25 px-4 py-2 rounded-full transition-colors self-start sm:self-auto shrink-0"
        >
          <span>Portal Demo Web</span>
          <span class="material-symbols-outlined text-[15px]">open_in_new</span>
        </a>
      </div>
    {/if}

    <!-- Search & Filter Bar -->
    <div class="mb-8 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
      <div class="flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap pb-2 md:pb-0 no-scrollbar">
        {#each activeCategories as cat}
          <button
            type="button"
            onclick={() => selectCategory(cat.id)}
            class="px-4 py-2 rounded-full text-xs font-label-bold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer border {selectedCategory === cat.id ? 'bg-primary text-on-primary border-primary shadow-sm' : 'bg-surface-container-lowest text-text-muted border-border-hairline hover:border-primary/40 hover:text-on-surface'}"
          >
            {cat.label}
          </button>
        {/each}
      </div>

      <div class="relative min-w-[260px] md:w-72">
        <span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted/60 text-[18px]">search</span>
        <input
          id="portfolio-search"
          name="search"
          aria-label="Cari portofolio atau demo"
          type="text"
          bind:value={searchQuery}
          placeholder={activeScope === 'system' ? 'Cari sistem, kasir, laundry...' : 'Cari padel, rental, properti...'}
          class="w-full bg-surface-container-lowest border border-border-hairline rounded-full pl-10 pr-8 py-2 text-xs font-body-md text-on-surface placeholder:text-text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
        />
        {#if searchQuery}
          <button
            type="button"
            onclick={() => (searchQuery = '')}
            aria-label="Hapus pencarian"
            class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-text-muted/60 hover:text-on-surface text-[16px] cursor-pointer"
          >
            close
          </button>
        {/if}
      </div>
    </div>

    <!-- Results Status Info -->
    <div class="mb-6 flex justify-between items-center text-xs text-text-muted font-label-bold">
      <p>
        Menampilkan <span class="text-on-surface font-bold">{filteredItems.length}</span> dari {scopedItems.length} {activeScope === 'system' ? 'sistem' : 'website'}
      </p>
      {#if selectedCategory !== 'all' || searchQuery}
        <button
          type="button"
          onclick={clearFilters}
          class="text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <span class="material-symbols-outlined text-[14px]">refresh</span>
          Reset Filter
        </button>
      {/if}
    </div>

    <!-- Portfolio Grid -->
    {#if filteredItems.length > 0}
      {#if activeScope === 'system'}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {#each filteredItems as item (item.id)}
            <article class="bg-white rounded-[24px] border border-border-hairline overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-[0_20px_40px_rgba(0,105,72,0.1)] hover:-translate-y-1 transition-all duration-300 group hover:border-primary/35">
              <div>
                <!-- Cohesive Neutral Screenshot Frame (no harsh black box) -->
                <div class="relative aspect-[16/10] w-full overflow-hidden bg-surface-container-low flex items-center justify-center p-2.5 border-b border-border-hairline">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-contain rounded-xl border border-border-hairline/70 shadow-xs bg-white group-hover:scale-[1.02] transition-transform duration-300"
                  />

                  <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold shadow-xs {item.status === 'Klien Aktif' ? 'bg-primary text-on-primary' : 'bg-white/95 text-on-surface border border-border-hairline'}">
                      {item.status}
                    </span>
                  </div>
                </div>

                <!-- Content Body -->
                <div class="p-5 sm:p-6">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <p class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold truncate">
                      {item.categoryLabel}
                    </p>
                    <span class="font-mono text-[11px] text-text-muted shrink-0">{item.year}</span>
                  </div>

                  <h3 class="font-headline-md text-lg font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p class="font-body-md text-xs text-text-muted leading-relaxed line-clamp-2 mb-4">
                    {item.tagline}
                  </p>

                  <!-- Metrics -->
                  <div class="grid grid-cols-3 gap-2 py-2.5 px-3 bg-surface-container-low rounded-xl border border-border-hairline mb-4">
                    {#each item.metrics as metric}
                      <div class="text-center">
                        <p class="text-xs font-bold text-primary truncate">{metric.value}</p>
                        <p class="text-[10px] text-text-muted uppercase tracking-tight truncate">{metric.label}</p>
                      </div>
                    {/each}
                  </div>

                  <!-- Tech Stack Chips -->
                  <div class="flex flex-wrap gap-1.5">
                    {#each item.techStack.slice(0, 4) as tech}
                      <span class="px-2 py-0.5 rounded-md bg-surface-container text-text-muted text-[10px] font-mono">
                        {tech}
                      </span>
                    {/each}
                  </div>
                </div>
              </div>

              <!-- Compact Action Footer -->
              <div class="px-5 sm:px-6 pb-5 pt-4 border-t border-border-hairline/70 flex items-center gap-2">
                {#if item.hasDemo && item.demoUrl}
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary py-2.5 px-4 rounded-full font-label-bold text-xs hover:bg-primary-container transition-colors"
                  >
                    <span class="material-symbols-outlined text-[16px]">play_circle</span>
                    <span>Coba Demo</span>
                  </a>
                {:else}
                  <div class="flex-1 py-2.5 px-3 rounded-full bg-surface-container text-text-muted text-[11px] font-medium text-center inline-flex items-center justify-center gap-1 select-none">
                    <span class="material-symbols-outlined text-[14px]">lock</span>
                    <span>Intranet Klien</span>
                  </div>
                {/if}

                {#if item.hasCaseStudy && item.caseStudyUrl}
                  <a
                    href={item.caseStudyUrl}
                    class="inline-flex items-center justify-center gap-1 text-on-surface hover:text-primary py-2.5 px-4 rounded-full font-label-bold text-xs hover:bg-surface-container-low transition-colors border border-border-hairline shrink-0"
                  >
                    <span>Detail</span>
                    <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </a>
                {/if}
              </div>
            </article>
          {/each}
        </div>
      {:else}
        <!-- Visual-First Landing Page Grid (exact 1280/671 ratio + smart portrait framing) -->
        <div class="grid gap-6 {filteredItems.length <= 2 ? 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}">
          {#each filteredItems as item (item.id)}
            {@const isPortrait = portraitIds[item.id] ?? (item.slug === 'layar-motion' || item.slug === 'cukuran-barbershop')}
            <article class="bg-white rounded-[24px] border border-border-hairline overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-[0_22px_44px_rgba(0,105,72,0.1)] hover:-translate-y-1 transition-all duration-300 group hover:border-primary/35">
              <div>
                <!-- Minimal Browser Chrome with Real Demo URL -->
                <div class="border-b border-border-hairline bg-surface-container-low">
                  <div class="px-3.5 py-2 flex items-center justify-between border-b border-border-hairline/80 bg-white/90 gap-2">
                    <div class="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span class="w-2 h-2 rounded-full bg-slate-300/70"></span>
                      <span class="w-2 h-2 rounded-full bg-slate-300/70"></span>
                      <span class="w-2 h-2 rounded-full bg-slate-300/70"></span>
                    </div>
                    <span class="px-2.5 py-0.5 rounded-full bg-surface-container text-[10px] font-mono text-text-muted truncate max-w-[210px]">
                      {displayHostPath(item.demoUrl, item.slug)}
                    </span>
                    <button
                      type="button"
                      onclick={() => openPreview(item, 0)}
                      aria-label="Preview layar {item.client}"
                      class="w-6 h-6 rounded-full hover:bg-primary/10 text-text-muted hover:text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      title="Preview Layar"
                    >
                      <span class="material-symbols-outlined text-[15px]">zoom_in</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onclick={() => openPreview(item, 0)}
                    aria-label="Buka galeri preview {item.client}"
                    class="relative aspect-[1280/671] w-full overflow-hidden bg-surface-container-low block cursor-zoom-in text-left p-0 border-0"
                  >
                    {#if isPortrait}
                      <!-- Ambient blurred backdrop so portrait screenshots never crop headlines -->
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        class="absolute inset-0 w-full h-full object-cover blur-xl opacity-45 scale-110 pointer-events-none"
                      />
                    {/if}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      onload={(e) => handleThumbLoad(item.id, e)}
                      class="relative z-10 w-full h-full {isPortrait ? 'object-contain py-1.5' : item.image.startsWith('/projects/catalog/') ? 'object-cover object-center' : 'object-cover object-top'} group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div class="absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-on-surface text-[11px] font-label-bold shadow-sm">
                        <span class="material-symbols-outlined text-[14px] text-primary">photo_library</span>
                        <span>{item.gallery.length} Layar</span>
                      </span>
                      {#if isPortrait}
                        <span class="px-2 py-0.5 rounded-full bg-black/70 text-white font-mono text-[10px]">Tampilan Mobile</span>
                      {/if}
                    </div>
                  </button>
                </div>

                <!-- Content Body -->
                <div class="p-5 sm:p-6">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <p class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold truncate">
                      {item.categoryLabel}
                    </p>
                    <span class="font-mono text-[11px] text-text-muted shrink-0">{item.year}</span>
                  </div>

                  <h3 class="font-headline-md text-lg font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p class="font-body-md text-xs text-text-muted leading-relaxed line-clamp-2 mb-4">
                    {item.tagline}
                  </p>

                  <!-- Compact Metrics -->
                  <div class="grid grid-cols-3 gap-2 py-2.5 px-3 bg-surface-container-low rounded-xl border border-border-hairline mb-4">
                    {#each item.metrics as metric}
                      <div class="text-center">
                        <p class="text-xs font-bold text-primary truncate">{metric.value}</p>
                        <p class="text-[10px] text-text-muted uppercase tracking-tight truncate">{metric.label}</p>
                      </div>
                    {/each}
                  </div>

                  <div class="flex flex-wrap gap-1.5">
                    {#each item.techStack.slice(0, 4) as tech}
                      <span class="px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant text-[10px] font-mono">
                        {tech}
                      </span>
                    {/each}
                  </div>
                </div>
              </div>

              <!-- Balanced Single-Row Action Footer -->
              <div class="px-5 sm:px-6 pb-5 pt-4 border-t border-border-hairline/70 flex items-center gap-2">
                {#if item.demoUrl}
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary py-2.5 px-4 rounded-full font-label-bold text-xs hover:bg-primary-container transition-colors"
                  >
                    <span class="material-symbols-outlined text-[15px]">north_east</span>
                    <span>Buka Live</span>
                  </a>
                {/if}
                <button
                  type="button"
                  onclick={() => openPreview(item, 0)}
                  aria-label="Preview galeri {item.client}"
                  title="Preview Layar"
                  class="inline-flex items-center justify-center gap-1 text-on-surface hover:text-primary py-2.5 px-3.5 rounded-full font-label-bold text-xs hover:bg-surface-container-low transition-colors border border-border-hairline cursor-pointer shrink-0"
                >
                  <span class="material-symbols-outlined text-[15px]">photo_library</span>
                  <span class="hidden sm:inline">Preview</span>
                </button>
                {#if item.hasCaseStudy && item.caseStudyUrl}
                  <a
                    href={item.caseStudyUrl}
                    aria-label="Detail {item.client}"
                    class="inline-flex items-center justify-center text-on-surface hover:text-primary w-9 h-9 rounded-full hover:bg-surface-container-low transition-colors border border-border-hairline shrink-0"
                    title="Konsep Desain"
                  >
                    <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                {/if}
              </div>
            </article>
          {/each}
        </div>
      {/if}
    {:else}
      <div class="text-center py-20 bg-surface-container-lowest rounded-3xl border border-dashed border-border-hairline max-w-xl mx-auto">
        <span class="material-symbols-outlined text-4xl text-text-muted/50 mb-3">search_off</span>
        <h3 class="text-base font-bold text-on-surface mb-1">Tidak ada portofolio yang cocok</h3>
        <p class="text-xs text-text-muted mb-6">Coba ganti kata kunci pencarian atau hapus filter kategori.</p>
        <button
          type="button"
          onclick={clearFilters}
          class="bg-primary text-on-primary px-6 py-2 rounded-full font-label-bold text-xs hover:bg-primary-container transition-colors shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>Tampilkan Semua</span>
          <span class="material-symbols-outlined text-[14px]">refresh</span>
        </button>
      </div>
    {/if}

    <!-- Bottom CTA Section -->
    <section class="mt-20 footer-cta-card rounded-[28px] p-8 md:p-14 bg-gradient-to-br from-[#111827] via-[#162130] to-[#0d131d] border border-white/10 text-center shadow-xl relative overflow-hidden">
      <div class="max-w-3xl mx-auto relative z-10">
        <span class="inline-block bg-white/10 border border-white/15 text-emerald-300 font-mono text-[11px] uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 font-semibold">
          Konsultasi Gratis
        </span>
        <h2 class="font-headline-lg-mobile md:font-headline-lg text-white mb-4 tracking-tight">
          {activeScope === 'system'
            ? 'Punya alur kerja khusus yang belum ada di katalog?'
            : 'Butuh website atau landing page seperti contoh di atas?'}
        </h2>
        <p class="font-body-lg text-white/75 mb-8 leading-relaxed max-w-2xl mx-auto">
          {activeScope === 'system'
            ? 'Ceritakan kebutuhan operasional usahamu. Kami bangun sistem yang pas dengan SOP timmu tanpa sewa bulanan wajib.'
            : 'Kirim referensi singkat lewat WhatsApp. Kami bantu susun tampilan yang rapi di HP dan siap pakai untuk promosi.'}
        </p>
        <div class="flex flex-col sm:flex-row justify-center items-center gap-3.5">
          <a
            use:magneticButton={{ strength: 14 }}
            href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20mau%20konsultasi%20pembuatan%20sistem%20atau%20landing%20page"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-primary text-on-primary px-7 py-3.5 rounded-full font-label-bold text-sm hover:bg-primary-container transition-colors duration-300 shadow-md inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            <span>Chat WhatsApp</span>
          </a>
          <a
            href="/"
            class="bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-full font-label-bold text-sm hover:bg-white/20 transition-colors duration-300 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span class="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Kembali ke Beranda</span>
          </a>
        </div>
      </div>
    </section>

  </main>

  <!-- Clean Footer -->
  <footer class="bg-surface-container-lowest border-t border-border-hairline py-8 text-center text-text-muted font-label-bold text-xs">
    <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="flex items-center gap-2.5">
        <img src="/logo.webp" alt="Svralabs" width="776" height="250" loading="lazy" decoding="async" class="brand-logo h-5 w-auto" />
        <span>© {new Date().getFullYear()} Svralabs · Pekalongan</span>
      </div>
      <div class="flex items-center gap-4">
        <a href="/" class="hover:text-primary transition-colors">Beranda</a>
        <span>·</span>
        <a href="/portfolio" class="text-primary font-bold">Portofolio</a>
        <span>·</span>
        <a href="/privasi" class="hover:text-primary transition-colors">Privasi</a>
        <span>·</span>
        <a href="/#kontak" class="hover:text-primary transition-colors">Kontak</a>
      </div>
    </div>
  </footer>
</div>

<!-- Interactive Preview Layar Lightbox Modal -->
{#if previewProject}
  {@const currentSlide = previewProject.gallery[previewSlideIndex]}
  <div
    class="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-label="Preview Layar {previewProject.client}"
  >
    <button
      type="button"
      onclick={closePreview}
      aria-label="Tutup preview"
      class="absolute inset-0 w-full h-full bg-black/80 backdrop-blur-sm border-0 cursor-default"
    ></button>
    <div class="relative z-10 bg-white rounded-[28px] border border-border-hairline shadow-2xl max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]">
      <!-- Modal Header -->
      <div class="px-5 sm:px-6 py-4 border-b border-border-hairline flex items-center justify-between gap-4 bg-white">
        <div class="min-w-0">
          <div class="flex items-center gap-2 text-[11px] font-mono font-semibold text-primary uppercase tracking-wider">
            <span>{previewProject.client}</span>
            <span class="text-text-muted/40">·</span>
            <span>{previewSlideIndex + 1} / {previewProject.gallery.length}</span>
          </div>
          <h3 class="font-headline-md text-sm sm:text-base font-bold text-on-surface truncate mt-0.5">
            {currentSlide?.title || previewProject.title}
          </h3>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          {#if previewProject.demoUrl}
            <a
              href={previewProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="hidden sm:inline-flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2 rounded-full text-xs font-label-bold hover:bg-primary-container transition-colors"
            >
              <span>Buka Website Live</span>
              <span class="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
          {/if}
          <button
            type="button"
            onclick={closePreview}
            aria-label="Tutup preview"
            class="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors cursor-pointer"
          >
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>

      <!-- Main Image Viewport -->
      <div class="relative bg-surface-container-low flex-1 min-h-0 flex items-center justify-center overflow-hidden p-3 sm:p-5">
        {#if currentSlide}
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            class="max-h-[58vh] w-auto max-w-full rounded-2xl border border-border-hairline shadow-md object-contain bg-white"
          />
        {/if}

        {#if previewProject.gallery.length > 1}
          <button
            type="button"
            onclick={prevSlide}
            aria-label="Slide sebelumnya"
            class="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-on-surface border border-border-hairline shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <span class="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button
            type="button"
            onclick={nextSlide}
            aria-label="Slide berikutnya"
            class="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-on-surface border border-border-hairline shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <span class="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        {/if}
      </div>

      <!-- Modal Caption & Section Switcher Strip -->
      <div class="px-5 sm:px-6 py-4 border-t border-border-hairline bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p class="font-body-md text-xs text-text-muted leading-relaxed max-w-xl">
          {currentSlide?.desc || previewProject.description}
        </p>

        <div class="flex items-center gap-2 overflow-x-auto shrink-0 pb-1 sm:pb-0">
          {#each previewProject.gallery as slide, i}
            <button
              type="button"
              onclick={() => (previewSlideIndex = i)}
              class="px-3 py-1.5 rounded-full text-[11px] font-label-bold whitespace-nowrap transition-colors cursor-pointer border {previewSlideIndex === i ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-low text-text-muted border-border-hairline hover:text-on-surface'}"
            >
              {i + 1}. {slide.title.split(' ')[0]}
            </button>
          {/each}
        </div>
      </div>
    </div>
  </div>
{/if}
