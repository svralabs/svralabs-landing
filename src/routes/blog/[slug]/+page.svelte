<script lang="ts">
  import type { PageData } from './$types';

  let { data } = $props<{ data: PageData }>();
  const article = $derived(data.article);
  const related = $derived(data.related);
  const canonicalUrl = $derived(`https://www.svralabs.com/blog/${article.slug}`);
  const ogImage = $derived(`https://www.svralabs.com${article.image}`);

  const jsonLd = $derived({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: ogImage,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        author: { '@type': 'Organization', name: 'Svralabs' },
        publisher: {
          '@type': 'Organization',
          name: 'Svralabs',
          logo: { '@type': 'ImageObject', url: 'https://www.svralabs.com/logo.png' }
        },
        mainEntityOfPage: canonicalUrl
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://www.svralabs.com/' },
          { '@type': 'ListItem', position: 2, name: article.title, item: canonicalUrl }
        ]
      }
    ]
  });
</script>

<svelte:head>
  <title>{article.title} | Blog Svralabs</title>
  <meta name="description" content={article.excerpt} />
  <meta property="og:title" content="{article.title} | Svralabs" />
  <meta property="og:description" content={article.excerpt} />
  <meta property="og:type" content="article" />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={ogImage} />
  <link rel="canonical" href={canonicalUrl} />
  {@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>`}
</svelte:head>

<div class="min-h-screen bg-surface text-on-surface font-body-md flex flex-col">
  <header class="fixed left-1/2 -translate-x-1/2 w-[94%] max-w-5xl rounded-full border z-50 top-4 sm:top-5 bg-white/90 border-border-hairline shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-xl">
    <div class="flex justify-between items-center px-5 sm:px-7 py-2.5 sm:py-3">
      <div class="flex items-center gap-3 min-w-0">
        <a href="/" aria-label="Beranda Svralabs" class="flex items-center shrink-0">
          <img src="/logo.webp" alt="Svralabs" width="776" height="250" class="brand-logo h-6 md:h-7 w-auto object-contain" />
        </a>
        <span class="text-text-muted/40 hidden sm:inline">/</span>
        <span class="font-mono text-[11px] uppercase tracking-wider text-text-muted hidden sm:inline">Catatan Lapangan</span>
      </div>
      <a href="/#blog" class="text-text-muted hover:text-primary text-xs sm:text-sm font-label-bold transition-colors inline-flex items-center gap-1 shrink-0">
        <span class="material-symbols-outlined text-[17px]">arrow_back</span>
        <span>Kembali</span>
      </a>
    </div>
  </header>

  <main class="flex-1 pt-28 md:pt-32 pb-16 px-4 sm:px-6 max-w-3xl w-full mx-auto">
    <article class="bg-white rounded-[28px] border border-border-hairline p-6 sm:p-10 shadow-xs space-y-6">
      <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold">{article.category}</span>
        <span class="text-text-muted">{article.readTime}</span>
        <span class="text-text-muted/40">·</span>
        <span class="text-text-muted">{article.publishedAt}</span>
      </div>

      <h1 class="font-headline-lg-mobile sm:font-headline-lg text-on-surface tracking-tight leading-tight">
        {article.title}
      </h1>

      <p class="font-body-lg text-text-muted leading-relaxed">
        {article.excerpt}
      </p>

      <div class="rounded-2xl overflow-hidden border border-border-hairline aspect-[16/9] bg-surface-faint">
        <img src={article.image} alt={article.alt} width="512" height="286" class="w-full h-full object-cover" />
      </div>

      {#each article.sections as sec}
        <section class="space-y-2.5">
          <h2 class="font-headline-md text-xl font-semibold text-on-surface">{sec.heading}</h2>
          <p class="text-sm sm:text-[15px] text-text-muted leading-relaxed">{sec.body}</p>
        </section>
      {/each}

      <div class="bg-surface-container-low rounded-2xl p-5 sm:p-6 border border-border-hairline space-y-3">
        <p class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">Poin Penting di Lapangan</p>
        <ul class="space-y-2.5">
          {#each article.points as point}
            <li class="flex items-start gap-2.5 text-sm text-on-surface leading-relaxed">
              <span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">check_circle</span>
              <span>{point}</span>
            </li>
          {/each}
        </ul>
      </div>

      <div class="p-5 rounded-2xl bg-primary/10 border border-primary/20">
        <p class="text-sm text-on-surface leading-relaxed font-medium">{article.takeaway}</p>
      </div>

      <div class="pt-4 border-t border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <a href={article.relatedService.href} class="text-sm font-label-bold text-primary hover:underline inline-flex items-center gap-1">
          <span>{article.relatedService.label}</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
        <a
          href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20ingin%20konsultasi%20setelah%20membaca%20artikel%20{encodeURIComponent(article.title)}"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-primary text-on-primary px-5 py-2.5 rounded-full text-xs sm:text-sm font-label-bold hover:brightness-110 transition-all inline-flex items-center justify-center gap-1.5 shrink-0"
        >
          <span class="material-symbols-outlined text-[16px]">chat</span>
          <span>Konsultasi Gratis</span>
        </a>
      </div>
    </article>

    {#if related.length > 0}
      <section class="mt-10">
        <h2 class="font-headline-md text-lg font-semibold text-on-surface mb-4">Artikel Lainnya</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {#each related as rel}
            <a href="/blog/{rel.slug}" class="bg-white rounded-2xl border border-border-hairline p-4 hover:border-primary/35 transition-colors group">
              <span class="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">{rel.category}</span>
              <h3 class="font-headline-md text-sm font-semibold text-on-surface group-hover:text-primary transition-colors mt-1 leading-snug">{rel.title}</h3>
              <p class="text-xs text-text-muted mt-1.5 line-clamp-2">{rel.excerpt}</p>
            </a>
          {/each}
        </div>
      </section>
    {/if}
  </main>

  <footer class="border-t border-border-hairline bg-surface-container-lowest py-7 px-6 text-xs text-text-muted font-label-bold">
    <div class="max-w-3xl mx-auto flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
      <span>© {new Date().getFullYear()} Svralabs · Pekalongan</span>
      <span class="hidden sm:inline">·</span>
      <a href="/" class="hover:text-primary transition-colors">Beranda</a>
      <span>·</span>
      <a href="/portfolio" class="hover:text-primary transition-colors">Portofolio</a>
      <span>·</span>
      <a href="/privasi" class="hover:text-primary transition-colors">Privasi</a>
    </div>
  </footer>
</div>
