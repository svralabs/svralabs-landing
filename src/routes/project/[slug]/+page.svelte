<script lang="ts">
  import { onMount } from 'svelte';
  import type { PageData } from './$types';
  import { fadeUp, fadeIn, staggerFadeUp, glareCard, magneticButton, shimmerButton } from '$lib/actions/motion';

  let { data } = $props<{ data: PageData }>();
  let project = $derived(data.project);
  let related = $derived(data.relatedProjects);
  let isLiveClient = $derived(project.status === 'Klien Aktif');
  let backHref = $derived(project.projectType === 'landing-page' ? '/portfolio?scope=landing' : '/portfolio');
  let ogImageUrl = $derived(`https://www.svralabs.com${encodeURI(project.heroImage)}`);

  let heroPortrait = $state(false);
  let portraitGallery = $state<Record<string, boolean>>({});
  let lightboxIndex = $state<number | null>(null);

  const isKnownPortrait = $derived(
    project.slug === 'layar-motion' || project.slug === 'cukuran-barbershop'
  );
  const useHeroPortrait = $derived(heroPortrait || isKnownPortrait);

  function checkHeroOrientation(event: Event) {
    const img = event.currentTarget as HTMLImageElement | null;
    if (img && img.naturalHeight > img.naturalWidth) {
      heroPortrait = true;
    }
  }

  function checkGalleryOrientation(src: string, event: Event) {
    const img = event.currentTarget as HTMLImageElement | null;
    if (img && img.naturalHeight > img.naturalWidth && !portraitGallery[src]) {
      portraitGallery = { ...portraitGallery, [src]: true };
    }
  }

  function openLightbox(index: number) {
    lightboxIndex = index;
  }

  function closeLightbox() {
    lightboxIndex = null;
  }

  function nextSlide() {
    if (lightboxIndex === null || project.gallery.length === 0) return;
    lightboxIndex = (lightboxIndex + 1) % project.gallery.length;
  }

  function prevSlide() {
    if (lightboxIndex === null || project.gallery.length === 0) return;
    lightboxIndex = (lightboxIndex - 1 + project.gallery.length) % project.gallery.length;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  }

  $effect(() => {
    // Reset local states when navigating between project slugs
    const _slug = project.slug;
    heroPortrait = false;
    lightboxIndex = null;
  });

  onMount(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
  <title>{project.client} · {project.title} | Svralabs</title>
  <meta name="description" content="{project.tagline} Dibangun oleh Svralabs Software House Pekalongan." />
  <meta property="og:title" content="{project.client} · {project.title} | Svralabs" />
  <meta property="og:description" content="{project.description}" />
  <meta property="og:image" content={ogImageUrl} />
  <meta property="og:url" content="https://www.svralabs.com/project/{project.slug}" />
  <link rel="canonical" href="https://www.svralabs.com/project/{project.slug}" />
</svelte:head>

<div class="bg-surface text-on-surface antialiased min-h-screen font-body-md selection:bg-primary-container selection:text-on-primary-container">

  <!-- Fixed Header Navigation -->
  <header class="fixed left-1/2 -translate-x-1/2 w-[94%] max-w-7xl rounded-full border z-50 top-4 sm:top-5 bg-white/90 border-border-hairline shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-xl">
    <div class="flex justify-between items-center px-5 sm:px-7 py-2.5 sm:py-3">
      <div class="flex items-center gap-3 min-w-0">
        <a class="flex items-center shrink-0" href="/" aria-label="Beranda Svralabs">
          <img src="/logo.webp" alt="Svralabs" width="776" height="250" class="brand-logo h-6 md:h-7 w-auto object-contain" />
        </a>
        <span class="text-text-muted/40 hidden sm:inline">/</span>
        <a href={backHref} class="font-mono text-[11px] uppercase tracking-wider text-text-muted hover:text-on-surface transition-colors hidden sm:inline shrink-0">
          {project.projectType === 'landing-page' ? 'Website' : 'Project'}
        </a>
        <span class="text-text-muted/40 hidden md:inline">/</span>
        <span class="font-label-sm text-on-surface font-semibold truncate max-w-[180px] hidden md:inline">{project.client}</span>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <a href={backHref} class="text-text-muted hover:text-on-surface text-xs sm:text-sm font-label-bold transition-colors inline-flex items-center gap-1">
          <span class="material-symbols-outlined text-[17px]">arrow_back</span>
          <span class="hidden sm:inline">{project.projectType === 'landing-page' ? 'Semua Website' : 'Semua Project'}</span>
        </a>

        {#if project.hasDemo && project.demoUrl}
          <a
            use:magneticButton
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="bg-primary text-on-primary px-4 sm:px-5 py-2 rounded-full font-label-bold text-xs sm:text-sm hover:bg-primary-container transition-all duration-300 shadow-sm inline-flex items-center gap-1.5"
          >
            <span class="material-symbols-outlined text-[16px]">play_circle</span>
            <span>{project.projectType === 'landing-page' ? 'Lihat Web Live' : 'Coba Demo'}</span>
          </a>
        {:else}
          <a
            use:magneticButton
            href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20tertarik%20dengan%20solusi%20seperti%20{encodeURIComponent(project.title)}"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-on-surface text-surface px-4 sm:px-5 py-2 rounded-full font-label-bold text-xs sm:text-sm hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-sm inline-flex items-center gap-1.5"
          >
            <span>Konsultasi</span>
            <span class="material-symbols-outlined text-[15px]">chat</span>
          </a>
        {/if}
      </div>
    </div>
  </header>

  <main class="pt-28 md:pt-32">
    <!-- Hero Section -->
    <section use:fadeIn={{ duration: 0.7 }} class="pt-6 md:pt-10 pb-14 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      <div use:fadeUp={{ duration: 0.7 }} class="max-w-4xl mx-auto text-center mb-10 md:mb-12">
        <div class="inline-flex items-center gap-2 bg-surface-container border border-border-hairline rounded-full px-4 py-1.5 mb-5">
          <span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: 'FILL' 1;">
            {#if project.category === 'layanan-publik'}medical_services
            {:else if project.category === 'fnb'}local_cafe
            {:else if project.category === 'pos-retail'}storefront
            {:else if project.projectType === 'landing-page'}web
            {:else}precision_manufacturing
            {/if}
          </span>
          <span class="font-mono text-[11px] uppercase tracking-wider text-on-surface font-semibold">{project.categoryLabel}</span>
          <span class="text-text-muted/40">·</span>
          <span class="font-mono text-[11px] text-primary font-semibold">{project.status}</span>
        </div>

        <h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-5 leading-tight tracking-tight">
          {project.title}
        </h1>

        <p class="font-body-lg text-body-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          {project.tagline}
        </p>

        <!-- CTAs Strip -->
        <div class="flex flex-wrap items-center justify-center gap-3 mt-7">
          {#if project.hasDemo && project.demoUrl}
            <a
              use:shimmerButton
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="bg-primary text-on-primary px-6 py-3 rounded-full font-label-bold text-sm hover:bg-primary-container transition-all duration-300 shadow-md inline-flex items-center gap-2"
            >
              <span class="material-symbols-outlined text-[18px]">play_circle</span>
              <span>{project.projectType === 'landing-page' ? 'Buka Website Live' : 'Buka Live Demo'}</span>
              <span class="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          {/if}

          <a
            use:magneticButton
            href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20ingin%20diskusi%20sistem%20seperti%20{encodeURIComponent(project.title)}"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-surface-container-lowest text-on-surface border border-border-hairline px-6 py-3 rounded-full font-label-bold text-sm hover:bg-surface-container transition-all duration-300 shadow-xs inline-flex items-center gap-2"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            <span>Konsultasi Kebutuhan Serupa</span>
          </a>
        </div>
      </div>

      <!-- Main Screenshot Frame (exact 1280/671 for landing pages + blurred backdrop for portraits) -->
      <div use:fadeUp={{ delay: 0.12 }} class="max-w-5xl mx-auto">
        <div use:glareCard class="bg-surface-container-lowest rounded-[28px] p-2.5 md:p-4 border border-border-hairline shadow-[0_28px_64px_-16px_rgba(15,23,42,0.12)]">
          <div class="bg-surface-container-low rounded-[20px] overflow-hidden border border-border-hairline {project.projectType === 'landing-page' ? 'aspect-[1280/671]' : 'aspect-[16/10]'} relative">
            {#if useHeroPortrait}
              <img
                src={project.heroImage}
                alt=""
                aria-hidden="true"
                class="absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-110 pointer-events-none"
              />
            {/if}
            <img
              src={project.heroImage}
              alt={project.title}
              onload={checkHeroOrientation}
              class="relative z-10 w-full h-full {useHeroPortrait ? 'object-contain py-2' : 'object-cover object-top'}"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- At-a-Glance Facts Strip -->
    <section use:fadeIn class="py-10 bg-surface-container-low border-y border-border-hairline">
      <div use:staggerFadeUp class="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <div class="bg-white p-5 rounded-2xl border border-border-hairline">
          <p class="font-mono text-text-muted uppercase tracking-wider text-[11px] mb-1.5">Klien / Brand</p>
          <p class="font-headline-md text-base md:text-lg font-semibold text-on-surface">{project.client}</p>
          <p class="font-body-sm text-xs text-text-muted mt-0.5">{project.location}</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-border-hairline">
          <p class="font-mono text-text-muted uppercase tracking-wider text-[11px] mb-1.5">{project.projectType === 'landing-page' ? 'Kategori Desain' : 'Sektor Industri'}</p>
          <p class="font-headline-md text-base md:text-lg font-semibold text-on-surface">{project.categoryLabel}</p>
          <p class="font-body-sm text-xs text-text-muted mt-0.5">Tahun {project.year}</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-border-hairline">
          <p class="font-mono text-text-muted uppercase tracking-wider text-[11px] mb-1.5">Status</p>
          <p class="font-headline-md text-base md:text-lg font-semibold text-primary flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            <span>{project.status}</span>
          </p>
          <p class="font-body-sm text-xs text-text-muted mt-0.5">{project.badge}</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-border-hairline">
          <p class="font-mono text-text-muted uppercase tracking-wider text-[11px] mb-1.5">Tech Stack</p>
          <div class="flex flex-wrap gap-1.5 mt-1">
            {#each project.techStack.slice(0, 4) as tech}
              <span class="px-2 py-0.5 bg-surface-container border border-border-hairline rounded-md text-[10px] font-mono text-on-surface">
                {tech}
              </span>
            {/each}
          </div>
        </div>
      </div>
    </section>

    <!-- Key Metrics Highlight Section -->
    <section class="py-12 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {#each project.metrics as metric}
          <div class="p-6 md:p-8 rounded-[24px] bg-white border border-border-hairline shadow-xs flex flex-col justify-center text-center hover:-translate-y-0.5 transition-transform duration-200">
            <p class="font-mono text-3xl md:text-4xl font-bold text-primary mb-1.5 tracking-tight tabular-nums">{metric.value}</p>
            <p class="font-mono text-[11px] uppercase tracking-wider text-text-muted">{metric.label}</p>
          </div>
        {/each}
      </div>
    </section>

    <!-- Tantangan vs Solusi Section -->
    <section class="py-10 md:py-14 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

        <div use:fadeUp class="bg-white p-7 md:p-9 rounded-[28px] border border-border-hairline shadow-xs flex flex-col justify-between">
          <div>
            <div class="w-11 h-11 rounded-2xl bg-amber-500/12 text-amber-700 flex items-center justify-center mb-5">
              <span class="material-symbols-outlined text-[24px]">warning</span>
            </div>
            <h2 class="font-headline-lg text-2xl md:text-[26px] font-semibold text-on-surface mb-3">{project.projectType === 'landing-page' ? 'Arah Desain & Tujuan' : 'Tantangan Klien'}</h2>
            <p class="font-body-md text-text-muted text-sm leading-relaxed mb-5">
              {project.projectType === 'landing-page'
                ? 'Target tampilan dan pengalaman pengguna yang ingin dicapai halaman ini:'
                : 'Kendala operasional yang perlu diselesaikan sebelum sistem dibangun:'}
            </p>
            <ul class="space-y-3">
              {#each project.challenges as ch}
                <li class="flex items-start gap-3 text-sm text-on-surface leading-relaxed">
                  <span class="material-symbols-outlined text-amber-600 text-[18px] shrink-0 mt-0.5">remove_circle_outline</span>
                  <span>{ch}</span>
                </li>
              {/each}
            </ul>
          </div>
        </div>

        <div use:fadeUp={{ delay: 0.12 }} class="bg-white p-7 md:p-9 rounded-[28px] border border-primary/25 shadow-xs relative overflow-hidden flex flex-col justify-between">
          <div>
            <div class="w-11 h-11 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center mb-5">
              <span class="material-symbols-outlined text-[24px]">check_circle</span>
            </div>
            <h2 class="font-headline-lg text-2xl md:text-[26px] font-semibold text-on-surface mb-3">{project.projectType === 'landing-page' ? 'Eksekusi Visual & Interaksi' : 'Pendekatan Svralabs'}</h2>
            <p class="font-body-md text-text-muted text-sm leading-relaxed mb-5">
              {project.projectType === 'landing-page'
                ? 'Tata letak, tipografi, animasi, dan alur pesan yang diterapkan:'
                : 'Fitur inti yang dirancang mengikuti alur kerja harian pengguna:'}
            </p>
            <ul class="space-y-3">
              {#each project.solutions as sol}
                <li class="flex items-start gap-3 text-sm text-on-surface font-medium leading-relaxed">
                  <span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                  <span>{sol}</span>
                </li>
              {/each}
            </ul>
          </div>
        </div>

      </div>
    </section>

    <!-- Galeri Antarmuka (Click to Zoom Lightbox) -->
    <section class="py-14 md:py-20 bg-surface-container-low border-y border-border-hairline">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div use:fadeUp class="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div class="inline-flex items-center gap-2.5 bg-white border border-border-hairline rounded-full px-4 py-1.5 mb-4">
            <span class="w-4 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">
              {isLiveClient ? 'Tangkapan Layar Sistem Aktif' : 'Galeri Layar Live Demo'}
            </span>
          </div>
          <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight">
            {project.projectType === 'landing-page' ? 'Tampilan Layar & ' : 'Alur Antarmuka & '}<span class="text-primary italic font-light">{project.projectType === 'landing-page' ? 'Detail Interaksi' : 'Fitur Utama'}</span>
          </h2>
          <p class="font-body-md text-text-muted text-sm mt-3 max-w-xl mx-auto">
            {isLiveClient
              ? 'Klik gambar mana saja untuk memperbesar tangkapan layar aplikasi yang dipakai klien.'
              : 'Klik gambar mana saja untuk memperbesar tampilan demo. Seluruh data di dalamnya bersifat simulasi.'}
          </p>
        </div>

        <div use:staggerFadeUp class="grid grid-cols-1 md:grid-cols-2 {project.gallery.length === 1 ? 'max-w-2xl mx-auto md:grid-cols-1' : project.gallery.length === 2 || project.gallery.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-6">
          {#each project.gallery as item, idx}
            {@const isGalPortrait = portraitGallery[item.image] ?? isKnownPortrait}
            <article class="bg-white rounded-[24px] p-4 border border-border-hairline shadow-xs hover:shadow-[0_18px_36px_rgba(0,105,72,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <button
                  type="button"
                  onclick={() => openLightbox(idx)}
                  aria-label="Perbesar {item.title}"
                  class="overflow-hidden rounded-2xl border border-border-hairline {project.projectType === 'landing-page' ? 'aspect-[1280/671]' : 'aspect-[16/10]'} mb-4 bg-surface-container-low relative w-full block cursor-zoom-in p-0"
                >
                  {#if isGalPortrait}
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
                    onload={(e) => checkGalleryOrientation(item.image, e)}
                    class="relative z-10 w-full h-full {isGalPortrait ? 'object-contain py-1.5' : 'object-cover object-top'} group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <span class="absolute bottom-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                    <span class="material-symbols-outlined text-[16px]">zoom_in</span>
                  </span>
                </button>
                <h3 class="font-headline-md text-base font-semibold text-on-surface px-1">{item.title}</h3>
                <p class="font-body-md text-xs text-text-muted px-1 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </article>
          {/each}
        </div>
      </div>
    </section>

    <!-- Dampak / Sorotan Hasil (Labeled Honestly for Client vs Demo) -->
    <section class="py-14 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
      <div use:fadeUp class="footer-cta-card bg-gradient-to-br from-[#0e1f18] via-[#10241c] to-[#0a1410] border border-emerald-500/20 text-white rounded-[28px] p-8 md:p-14 relative overflow-hidden shadow-2xl">
        <div class="relative z-10">
          <span class="inline-block bg-primary text-on-primary font-mono text-[11px] uppercase tracking-wider px-4 py-1 rounded-full mb-5 font-semibold">
            {isLiveClient ? 'Hasil di Lapangan' : 'Sorotan Fitur & Nilai Utama'}
          </span>

          <h2 class="font-headline-lg-mobile md:font-headline-lg text-white mb-8 tracking-tight">
            {isLiveClient ? 'Perubahan Setelah ' : 'Hal Utama yang '}<span class="text-emerald-300 font-light italic">{isLiveClient ? 'Implementasi' : 'Ditawarkan'}</span>
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-white/12">
            {#each project.businessImpacts as impact}
              <div>
                <p class="font-mono text-3xl md:text-4xl font-bold text-emerald-300 mb-2 tracking-tight tabular-nums">{impact.metric}</p>
                <h3 class="font-label-bold text-white text-base mb-1.5">{impact.title}</h3>
                <p class="font-body-md text-xs text-emerald-50/75 leading-relaxed">{impact.desc}</p>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </section>

    <!-- Live Demo Banner (If Applicable) -->
    {#if project.hasDemo && project.demoUrl}
      <section class="pb-14 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div class="bg-gradient-to-r from-[#0e2e23] to-[#111827] text-white rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-emerald-500/20">
          <div>
            <span class="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-[11px] font-mono font-semibold mb-3 border border-emerald-400/30">
              {project.projectType === 'landing-page' ? 'Website Live Aktif' : 'Demo Siap Coba'}
            </span>
            <h3 class="font-headline-md text-2xl md:text-3xl font-semibold text-white">
              {project.projectType === 'landing-page' ? 'Mau cek langsung versi live?' : 'Mau coba langsung aplikasinya?'}
            </h3>
            <p class="text-slate-300 text-sm mt-1.5 max-w-xl leading-relaxed">
              {project.projectType === 'landing-page'
                ? `Lihat langsung animasi, tata letak responsif, dan interaksi ${project.client} di browser.`
                : `Uji alur aplikasi ${project.client} langsung di browser tanpa daftar akun.`}
            </p>
          </div>
          <a
            use:shimmerButton
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="bg-emerald-400 hover:bg-emerald-300 text-[#052218] font-label-bold px-7 py-3.5 rounded-full text-sm shrink-0 transition-colors shadow-lg inline-flex items-center gap-2"
          >
            <span class="material-symbols-outlined text-[18px]">play_circle</span>
            <span>{project.projectType === 'landing-page' ? 'Buka Website Live' : 'Buka Live Demo'}</span>
            <span class="material-symbols-outlined text-[16px]">open_in_new</span>
          </a>
        </div>
      </section>
    {/if}

    <!-- Related Projects Strip -->
    {#if related.length > 0}
      <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-6 gap-4">
          <div>
            <h3 class="font-headline-md text-xl md:text-2xl font-semibold text-on-surface">Lihat Project Lainnya</h3>
            <p class="text-xs text-text-muted mt-0.5">Karya sistem operasional dan website lain dari Svralabs.</p>
          </div>
          <a href={backHref} class="text-primary text-xs sm:text-sm font-label-bold hover:underline inline-flex items-center gap-1 shrink-0">
            <span>Katalog Lengkap</span>
            <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          {#each related as rel}
            <a
              href="/project/{rel.slug}"
              class="group bg-white rounded-2xl p-4 border border-border-hairline shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-center"
            >
              <div class="w-full sm:w-36 h-24 rounded-xl border border-border-hairline bg-surface-container-low overflow-hidden shrink-0">
                <img
                  src={rel.image}
                  alt={rel.title}
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover object-top"
                />
              </div>
              <div class="flex-1 min-w-0">
                <span class="font-mono text-[10px] uppercase font-semibold text-primary tracking-wider">{rel.categoryLabel}</span>
                <h3 class="text-sm font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1 mt-0.5">{rel.client}</h3>
                <p class="text-xs text-text-muted line-clamp-2 mt-1">{rel.tagline}</p>
              </div>
              <span class="material-symbols-outlined text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all text-[20px] hidden sm:block">
                arrow_forward
              </span>
            </a>
          {/each}
        </div>
      </section>
    {/if}

    <!-- Bottom CTA Section -->
    <section class="py-14 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto text-center">
      <div use:fadeUp class="bg-white rounded-[28px] p-8 md:p-14 border border-border-hairline shadow-xs">
        <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4 tracking-tight">
          Punya Kebutuhan Serupa untuk Usahamu?
        </h2>
        <p class="font-body-lg text-body-lg text-text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
          Konsultasikan alur kerja bisnismu bersama tim Svralabs. Kami rancang sistem yang pas dengan operasional lapangan, tanpa ribet dan biaya membengkak.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-3.5">
          <a
            use:magneticButton
            href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20ingin%20konsultasi%20pembuatan%20sistem%20seperti%20{encodeURIComponent(project.title)}"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-on-surface text-surface px-8 py-3.5 rounded-full font-label-bold text-sm hover:bg-primary hover:text-on-primary transition-colors shadow-md inline-flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            <span>Konsultasi Proyek Gratis</span>
          </a>
          <a
            use:shimmerButton
            href={backHref}
            class="bg-surface-container-low text-on-surface border border-border-hairline px-8 py-3.5 rounded-full font-label-bold text-sm hover:bg-surface-container transition-colors inline-flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-[18px]">folder_special</span>
            <span>Jelajahi Katalog Lainnya</span>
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
        <a href={backHref} class="text-primary font-bold">Portofolio</a>
        <span>·</span>
        <a href="/privasi" class="hover:text-primary transition-colors">Privasi</a>
        <span>·</span>
        <a href="/#kontak" class="hover:text-primary transition-colors">Kontak</a>
      </div>
    </div>
  </footer>
</div>

<!-- Gallery Zoom Lightbox Modal -->
{#if lightboxIndex !== null && project.gallery[lightboxIndex]}
  {@const activeSlide = project.gallery[lightboxIndex]}
  <div
    class="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-label={activeSlide.title}
  >
    <button
      type="button"
      onclick={closeLightbox}
      aria-label="Tutup preview"
      class="absolute inset-0 w-full h-full bg-black/80 backdrop-blur-sm border-0 cursor-default"
    ></button>
    <div class="relative z-10 bg-white rounded-[28px] border border-border-hairline shadow-2xl max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]">
      <div class="px-5 sm:px-6 py-4 border-b border-border-hairline flex items-center justify-between gap-4 bg-white">
        <div class="min-w-0">
          <div class="flex items-center gap-2 text-[11px] font-mono font-semibold text-primary uppercase tracking-wider">
            <span>{project.client}</span>
            <span class="text-text-muted/40">·</span>
            <span>{lightboxIndex + 1} / {project.gallery.length}</span>
          </div>
          <h3 class="font-headline-md text-sm sm:text-base font-bold text-on-surface truncate mt-0.5">{activeSlide.title}</h3>
        </div>
        <button
          type="button"
          onclick={closeLightbox}
          aria-label="Tutup preview"
          class="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <div class="relative bg-surface-container-low flex-1 min-h-0 flex items-center justify-center overflow-hidden p-3 sm:p-5">
        <img
          src={activeSlide.image}
          alt={activeSlide.title}
          class="max-h-[62vh] w-auto max-w-full rounded-2xl border border-border-hairline shadow-md object-contain bg-white"
        />

        {#if project.gallery.length > 1}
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

      <div class="px-5 sm:px-6 py-4 border-t border-border-hairline bg-white">
        <p class="font-body-md text-xs text-text-muted leading-relaxed">{activeSlide.desc}</p>
      </div>
    </div>
  </div>
{/if}
