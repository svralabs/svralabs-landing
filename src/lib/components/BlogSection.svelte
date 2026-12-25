<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { sectionLayeredParallax, isReducedMotion } from '$lib/actions/gsapParallax';
  import { articles } from '$lib/data/articles';

  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, 3);
  const moreArticles = articles.slice(3);

  let blogRoot: HTMLElement;
  let headlineEl: HTMLElement;

  onMount(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: blogRoot,
          start: 'top 78%',
          toggleActions: 'play none none none',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      entranceTl.from('.blog-kicker', { opacity: 0, y: 12, duration: 0.45, clearProps: 'transform,opacity' }, 0);

      const words = headlineEl ? headlineEl.querySelectorAll('.blog-word') : [];
      if (words.length > 0) {
        entranceTl.from(
          words,
          { opacity: 0, yPercent: 112, duration: 0.72, stagger: 0.04, clearProps: 'transform,opacity' },
          0.08
        );
      }

      entranceTl.from(
        '.blog-card',
        { opacity: 0, y: 32, scale: 0.98, duration: 0.68, stagger: 0.12, clearProps: 'transform,opacity' },
        0.28
      );
    }, blogRoot);

    return () => ctx.revert();
  });
</script>

<section
  id="blog"
  bind:this={blogRoot}
  use:sectionLayeredParallax={{ bgSpeed: 0.4, contentSpeed: 0.14, fgSpeed: -0.2 }}
  class="w-full relative flex flex-col justify-center items-center py-16 md:py-24 bg-surface-container-low border-t border-border-hairline overflow-hidden"
>
  <div data-depth="bg" class="absolute inset-0 z-0 pointer-events-none opacity-25">
    <div class="absolute top-1/4 right-1/4 w-80 h-80 glow-orb-primary rounded-full"></div>
    <div class="absolute bottom-16 left-1/4 w-80 h-80 glow-orb-primary-fixed rounded-full"></div>
  </div>

  <div class="section-depth-stage w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-gutter relative z-10">

    <!-- Editorial Header -->
    <div data-depth="content" class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
      <div>
        <div class="blog-kicker flex items-center gap-3 mb-3">
          <span class="w-7 h-[2px] rounded-full bg-primary inline-block" aria-hidden="true"></span>
          <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-primary font-semibold">Catatan Lapangan</span>
        </div>
        <h2
          bind:this={headlineEl}
          class="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight"
        >
          <span class="inline-block overflow-hidden align-top"><span class="blog-word inline-block">Artikel</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="blog-word inline-block">praktis</span></span>
          <span class="inline-block overflow-hidden align-top"><span class="blog-word inline-block">untuk</span></span>
          <span class="inline-block overflow-hidden align-top pr-1"><span class="blog-word inline-block italic font-light text-primary">bisnis</span></span>
          <span class="inline-block overflow-hidden align-top pr-1.5"><span class="blog-word inline-block italic font-light text-primary">lokal.</span></span>
        </h2>
      </div>
      <p class="text-sm text-text-muted max-w-sm leading-relaxed">
        Ringkasan pendek soal kasir, kontrol stok, dan rapiin operasional harian.
      </p>
    </div>

    <!-- Asymmetric Magazine Feature Grid (7 cols Lead + 5 cols Stacked Side Notes) -->
    <div data-depth="foreground" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

      <!-- Lead Article (7 cols) -->
      <article class="blog-card lg:col-span-7 group bg-white rounded-[28px] border border-border-hairline overflow-hidden shadow-sm hover:shadow-[0_22px_45px_rgba(0,105,72,0.1)] hover:border-primary/30 transition-all duration-300 flex flex-col">
        <a
          href="/blog/{leadArticle.slug}"
          class="text-left flex flex-col h-full w-full p-4 sm:p-5"
        >
          <div class="overflow-hidden rounded-2xl mb-5 relative border border-border-hairline aspect-[16/9] bg-surface-faint w-full">
            <img
              alt={leadArticle.alt}
              width="512"
              height="286"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src={leadArticle.image}
              loading="lazy"
              decoding="async"
            />
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-primary text-[11px] font-label-bold shadow-xs border border-border-hairline">
              {leadArticle.category}
            </span>
          </div>

          <h3 class="font-headline-md text-xl sm:text-2xl leading-snug font-semibold text-on-surface mb-3 group-hover:text-primary transition-colors">
            {leadArticle.title}
          </h3>

          <p class="font-body-md text-sm text-text-muted mb-6 flex-grow leading-relaxed max-w-xl">
            {leadArticle.excerpt}
          </p>

          <div class="mt-auto pt-4 border-t border-border-hairline/70 w-full flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 text-sm font-label-bold text-on-surface group-hover:text-primary transition-colors">
              Baca Ringkasan Lengkap
              <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </span>
            <span class="font-mono text-[11px] text-text-muted">{leadArticle.readTime}</span>
          </div>
        </a>
      </article>

      <!-- Side Stacked Articles (5 cols) -->
      <div class="lg:col-span-5 flex flex-col gap-6">
        {#each sideArticles as article}
          <article class="blog-card flex-1 group bg-white rounded-[24px] border border-border-hairline p-4 sm:p-5 shadow-xs hover:shadow-[0_18px_36px_rgba(0,105,72,0.09)] hover:border-primary/30 transition-all duration-300 flex flex-col">
            <a
              href="/blog/{article.slug}"
              class="text-left flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 h-full w-full"
            >
              <div class="overflow-hidden rounded-xl relative border border-border-hairline aspect-[16/10] sm:w-40 lg:w-full xl:w-40 shrink-0 bg-surface-faint">
                <img
                  alt={article.alt}
                  width="512"
                  height="286"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={article.image}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div class="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="font-mono text-[11px] font-semibold text-primary uppercase tracking-wider">{article.category}</span>
                    <span class="font-mono text-[11px] text-text-muted shrink-0">{article.readTime}</span>
                  </div>
                  <h3 class="font-headline-md text-[17px] leading-snug font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p class="font-body-md text-xs text-text-muted leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>

                <span class="mt-3 inline-flex items-center gap-1 text-xs font-label-bold text-on-surface group-hover:text-primary transition-colors">
                  Baca Artikel
                  <span class="material-symbols-outlined text-[15px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </span>
              </div>
            </a>
          </article>
        {/each}
      </div>

    </div>

    {#if moreArticles.length > 0}
      <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {#each moreArticles as article}
          <a
            href="/blog/{article.slug}"
            class="bg-white rounded-2xl border border-border-hairline px-5 py-4 hover:border-primary/35 hover:shadow-xs transition-all flex items-center justify-between gap-4 group"
          >
            <div class="min-w-0">
              <div class="flex items-center gap-2 text-[11px] font-mono mb-1">
                <span class="text-primary font-semibold uppercase tracking-wider">{article.category}</span>
                <span class="text-text-muted/40">·</span>
                <span class="text-text-muted">{article.readTime}</span>
              </div>
              <h3 class="font-headline-md text-sm sm:text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                {article.title}
              </h3>
            </div>
            <span class="material-symbols-outlined text-primary text-[18px] shrink-0 group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
        {/each}
      </div>
    {/if}
  </div>
</section>
