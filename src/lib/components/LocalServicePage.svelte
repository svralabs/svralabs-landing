<script lang="ts">
  import { portfolioItems } from '$lib/data/portfolio';

  interface Props {
    slug: string;
    seoTitle: string;
    seoDescription: string;
    serviceName: string;
    serviceType: string;
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    waText: string;
    featuresTitle: string;
    featuresSubtitle: string;
    features: { icon: string; title: string; desc: string }[];
    showcaseSlugs: string[];
    showcaseTitle: string;
    showcaseDesc: string;
    processTitle: string;
    processSteps: { num: string; title: string; desc: string }[];
    faqs: { q: string; a: string }[];
    siblingLink: { href: string; label: string; desc: string };
  }

  let {
    slug,
    seoTitle,
    seoDescription,
    serviceName,
    serviceType,
    eyebrow,
    headlinePrefix,
    headlineAccent,
    subtitle,
    waText,
    featuresTitle,
    featuresSubtitle,
    features,
    showcaseSlugs,
    showcaseTitle,
    showcaseDesc,
    processTitle,
    processSteps,
    faqs,
    siblingLink
  }: Props = $props();

  const canonicalUrl = $derived(`https://www.svralabs.com/${slug}`);
  const waHref = $derived(`https://wa.me/6285158418944?text=${encodeURIComponent(waText)}`);
  const showcaseItems = $derived(
    showcaseSlugs
      .map((s) => portfolioItems.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
  );

  const portraitSlugs = new Set(['layar-motion', 'cukuran-barbershop']);

  const jsonLd = $derived({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: serviceName,
        serviceType,
        description: seoDescription,
        url: canonicalUrl,
        provider: {
          '@type': 'LocalBusiness',
          name: 'Svralabs',
          url: 'https://www.svralabs.com',
          telephone: '+6285158418944',
          email: 'svralabs@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Perum BRD Residence Blok K3 No. 9, Pringrejo, Pekalongan Barat',
            addressLocality: 'Kota Pekalongan',
            addressRegion: 'Jawa Tengah',
            postalCode: '51116',
            addressCountry: 'ID'
          },
          sameAs: [
            'https://www.threads.com/@svralabs',
            'https://github.com/svralabs'
          ]
        },
        areaServed: [
          { '@type': 'City', name: 'Kota Pekalongan' },
          { '@type': 'AdministrativeArea', name: 'Kabupaten Pekalongan' },
          { '@type': 'AdministrativeArea', name: 'Batang' },
          { '@type': 'AdministrativeArea', name: 'Pemalang' },
          { '@type': 'City', name: 'Kota Tegal' },
          { '@type': 'AdministrativeArea', name: 'Kabupaten Tegal' },
          { '@type': 'AdministrativeArea', name: 'Brebes' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://www.svralabs.com/' },
          { '@type': 'ListItem', position: 2, name: serviceName, item: canonicalUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  });
</script>

<svelte:head>
  <title>{seoTitle}</title>
  <meta name="description" content={seoDescription} />
  <meta property="og:title" content={seoTitle} />
  <meta property="og:description" content={seoDescription} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content="https://www.svralabs.com/logo.png" />
  <link rel="canonical" href={canonicalUrl} />
  {@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>`}
</svelte:head>

<div class="bg-surface text-on-surface antialiased min-h-screen font-body-md selection:bg-primary-container selection:text-on-primary-container flex flex-col">
  <header class="fixed left-1/2 -translate-x-1/2 w-[94%] max-w-7xl rounded-full border z-50 top-4 sm:top-5 bg-white/90 border-border-hairline shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-xl">
    <div class="flex justify-between items-center px-5 sm:px-7 py-2.5 sm:py-3">
      <div class="flex items-center gap-3 min-w-0">
        <a href="/" aria-label="Beranda Svralabs" class="flex items-center shrink-0">
          <img src="/logo.webp" alt="Svralabs" width="776" height="250" class="brand-logo h-6 md:h-7 w-auto object-contain" />
        </a>
        <span class="text-text-muted/40 hidden sm:inline">/</span>
        <span class="font-mono text-[11px] uppercase tracking-wider text-text-muted truncate hidden sm:inline">{serviceName}</span>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <a href="/portfolio?scope=landing" class="text-text-muted hover:text-on-surface text-xs sm:text-sm font-label-bold transition-colors hidden sm:inline">
          Katalog Website
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          class="bg-primary text-on-primary px-4 sm:px-5 py-2 rounded-full font-label-bold text-xs sm:text-sm hover:brightness-110 transition-all shadow-sm inline-flex items-center gap-1.5"
        >
          <span class="material-symbols-outlined text-[16px]">chat</span>
          <span>Konsultasi</span>
        </a>
      </div>
    </div>
  </header>

  <main class="flex-1 pt-28 md:pt-32">
    <!-- Hero -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-6 md:pt-10 pb-14 text-center">
      <nav aria-label="Breadcrumb" class="inline-flex items-center gap-2 text-xs text-text-muted font-mono mb-6">
        <a href="/" class="hover:text-primary transition-colors">Beranda</a>
        <span class="text-text-muted/40">/</span>
        <span class="text-on-surface">{serviceName}</span>
      </nav>

      <div class="block">
        <div class="inline-flex items-center gap-2.5 bg-white border border-border-hairline rounded-full px-4 py-1.5 mb-5 shadow-xs">
          <span class="w-4 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
          <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">{eyebrow}</span>
        </div>
      </div>

      <h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface max-w-4xl mx-auto mb-5 leading-tight tracking-tight">
        {headlinePrefix} <span class="italic font-light text-primary">{headlineAccent}</span>
      </h1>

      <p class="font-body-lg text-body-lg text-text-muted max-w-2xl mx-auto leading-relaxed mb-8">
        {subtitle}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto bg-primary text-on-primary px-7 py-3.5 rounded-full font-label-bold text-sm hover:brightness-110 transition-all shadow-md inline-flex items-center justify-center gap-2"
        >
          <span class="material-symbols-outlined text-[18px]">chat</span>
          Tanya Estimasi via WhatsApp
        </a>
        <a
          href="/portfolio?scope=landing"
          class="w-full sm:w-auto bg-white text-on-surface border border-border-hairline px-7 py-3.5 rounded-full font-label-bold text-sm hover:bg-surface-container transition-colors inline-flex items-center justify-center gap-2"
        >
          <span class="material-symbols-outlined text-[18px]">visibility</span>
          Lihat Demo Website Live
        </a>
      </div>
    </section>

    <!-- What's Included / Scope -->
    <section class="py-14 md:py-16 bg-surface-container-low border-y border-border-hairline">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div class="max-w-2xl mb-10">
          <h2 class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight mb-3">
            {featuresTitle}
          </h2>
          <p class="text-sm text-text-muted leading-relaxed">{featuresSubtitle}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {#each features as feat}
            <article class="bg-white rounded-[24px] p-6 border border-border-hairline shadow-xs">
              <div class="w-11 h-11 rounded-2xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center mb-4">
                <span class="material-symbols-outlined text-[22px]">{feat.icon}</span>
              </div>
              <h3 class="font-headline-md text-lg font-semibold text-on-surface mb-2">{feat.title}</h3>
              <p class="text-sm text-text-muted leading-relaxed">{feat.desc}</p>
            </article>
          {/each}
        </div>
      </div>
    </section>

    <!-- Live Website Showcase -->
    <section class="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div class="max-w-2xl">
          <div class="inline-flex items-center gap-2.5 mb-3">
            <span class="w-6 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">Live Showcase</span>
          </div>
          <h2 class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight">{showcaseTitle}</h2>
          <p class="text-sm text-text-muted mt-2 leading-relaxed">{showcaseDesc}</p>
        </div>
        <a href="/portfolio?scope=landing" class="text-primary text-sm font-label-bold hover:underline inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
          <span>Semua 12 Website</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each showcaseItems as item}
          {@const isPortrait = portraitSlugs.has(item.slug)}
          <article class="bg-white rounded-[24px] p-4 border border-border-hairline shadow-xs hover:shadow-[0_18px_36px_rgba(0,105,72,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <a href="/project/{item.slug}" class="block rounded-2xl overflow-hidden border border-border-hairline aspect-[1280/671] bg-surface-container-low relative mb-4">
                {#if isPortrait}
                  <img src={item.image} alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover blur-xl opacity-45 scale-110 pointer-events-none" />
                {/if}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  class="relative z-10 w-full h-full {isPortrait ? 'object-contain py-1.5' : 'object-cover object-top'} group-hover:scale-[1.03] transition-transform duration-500"
                />
              </a>
              <span class="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">{item.categoryLabel}</span>
              <h3 class="font-headline-md text-base font-semibold text-on-surface mt-1">
                <a href="/project/{item.slug}" class="hover:text-primary transition-colors">{item.client}</a>
              </h3>
              <p class="text-xs text-text-muted mt-1.5 leading-relaxed line-clamp-2">{item.tagline}</p>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 mt-4 border-t border-border-hairline/70">
              {#if item.demoUrl}
                <a href={item.demoUrl} target="_blank" rel="noopener noreferrer" class="text-xs font-label-bold text-primary hover:underline inline-flex items-center gap-1">
                  Buka Live
                  <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              {/if}
              <a href="/project/{item.slug}" class="text-xs font-label-bold text-on-surface hover:text-primary transition-colors inline-flex items-center gap-1 ml-auto">
                Detail
                <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
          </article>
        {/each}
      </div>
    </section>

    <!-- Process & Honest Pricing -->
    <section class="py-14 md:py-16 bg-surface-container-low border-y border-border-hairline">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7">
          <h2 class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight mb-6">{processTitle}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {#each processSteps as step}
              <div class="bg-white rounded-2xl p-5 border border-border-hairline">
                <span class="font-mono text-xs font-bold text-primary">{step.num}</span>
                <h3 class="font-headline-md text-base font-semibold text-on-surface mt-1.5 mb-1.5">{step.title}</h3>
                <p class="text-xs text-text-muted leading-relaxed">{step.desc}</p>
              </div>
            {/each}
          </div>
        </div>

        <div class="lg:col-span-5 footer-cta-card bg-gradient-to-br from-[#0e1f18] via-[#10241c] to-[#0a1410] border border-emerald-500/20 text-white rounded-[28px] p-7 sm:p-8 shadow-xl">
          <span class="inline-block px-3.5 py-1 rounded-full bg-primary text-on-primary font-mono text-[11px] uppercase tracking-wider font-semibold mb-4">
            Estimasi Biaya Transparan
          </span>
          <h3 class="font-headline-md text-2xl font-semibold text-white mb-2">Disesuaikan dengan kebutuhan halaman</h3>
          <p class="text-sm text-emerald-50/75 leading-relaxed mb-5">
            Biaya pembuatan website dan landing page menyesuaikan jumlah halaman, kebutuhan integrasi (form, booking, atau sistem kasir), serta domain/hosting. Untuk sistem web kustom penuh, paket mulai Rp 3,5 jt per proyek tanpa biaya bulanan wajib.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            class="w-full inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#052218] font-label-bold text-sm px-6 py-3 rounded-full transition-colors"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            Minta Penawaran Gratis
          </a>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-14 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
      <div class="text-center mb-10">
        <h2 class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight mb-2">Pertanyaan yang Sering Ditanyakan</h2>
        <p class="text-sm text-text-muted">Ringkasan teknis, kepemilikan file, dan proses pengerjaan untuk klien Pekalongan maupun luar kota.</p>
      </div>

      <div class="space-y-3">
        {#each faqs as item}
          <details class="group bg-white rounded-2xl border border-border-hairline p-5 open:border-primary/35 transition-colors">
            <summary class="font-label-bold text-sm sm:text-base text-on-surface cursor-pointer flex items-center justify-between gap-4 list-none">
              <span>{item.q}</span>
              <span class="material-symbols-outlined text-primary text-[20px] shrink-0 group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-sm text-text-muted leading-relaxed mt-3 pt-3 border-t border-border-hairline/70">{item.a}</p>
          </details>
        {/each}
      </div>

      <!-- Sibling Service Cross-link -->
      <a
        href={siblingLink.href}
        class="mt-10 bg-surface-container-low hover:bg-surface-container rounded-2xl border border-border-hairline p-5 flex items-center justify-between gap-4 transition-colors group"
      >
        <div>
          <span class="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">Layanan Terkait</span>
          <h3 class="font-headline-md text-base font-semibold text-on-surface group-hover:text-primary transition-colors mt-0.5">{siblingLink.label}</h3>
          <p class="text-xs text-text-muted mt-1">{siblingLink.desc}</p>
        </div>
        <span class="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform shrink-0">arrow_forward</span>
      </a>
    </section>
  </main>

  <footer class="bg-surface-container-lowest border-t border-border-hairline py-8 text-center text-text-muted font-label-bold text-xs">
    <div class="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="flex items-center gap-2.5">
        <img src="/logo.webp" alt="Svralabs" width="776" height="250" loading="lazy" decoding="async" class="brand-logo h-5 w-auto" />
        <span>© {new Date().getFullYear()} Svralabs · Pekalongan</span>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-4">
        <a href="/" class="hover:text-primary transition-colors">Beranda</a>
        <span>·</span>
        <a href="/portfolio" class="hover:text-primary transition-colors">Portofolio</a>
        <span>·</span>
        <a href="/privasi" class="hover:text-primary transition-colors">Privasi</a>
        <span>·</span>
        <a href="/#kontak" class="hover:text-primary transition-colors">Kontak</a>
      </div>
    </div>
  </footer>
</div>
