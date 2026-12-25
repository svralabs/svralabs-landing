<script lang="ts">
  import { page } from '$app/state';

  const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
  <title>{isNotFound ? 'Halaman Tidak Ditemukan' : `Terjadi Kendala (${page.status})`} | Svralabs</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="min-h-screen bg-surface text-on-surface flex flex-col justify-between font-body-md selection:bg-primary-container selection:text-on-primary-container">
  <header class="w-full px-4 sm:px-6 pt-5">
    <div class="max-w-5xl mx-auto rounded-full border border-border-hairline bg-white/90 backdrop-blur-xl px-5 sm:px-7 py-3 flex items-center justify-between shadow-sm">
      <a href="/" aria-label="Beranda Svralabs" class="flex items-center shrink-0">
        <img src="/logo.webp" alt="Svralabs" width="776" height="250" class="brand-logo h-6 md:h-7 w-auto object-contain" />
      </a>
      <a href="/portfolio" class="text-xs sm:text-sm font-label-bold text-text-muted hover:text-primary transition-colors">
        Portofolio &amp; Demo
      </a>
    </div>
  </header>

  <main class="flex-1 flex items-center justify-center px-4 sm:px-6 py-16">
    <div class="max-w-xl w-full bg-white rounded-[28px] border border-border-hairline p-8 sm:p-12 text-center shadow-[0_24px_60px_-18px_rgba(15,23,42,0.1)]">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container border border-border-hairline mb-5">
        <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold">
          Error {page.status}
        </span>
      </div>

      <h1 class="font-headline-lg-mobile sm:font-headline-lg text-on-surface mb-3 tracking-tight">
        {isNotFound ? 'Halaman tidak ditemukan' : 'Terjadi kendala saat memuat halaman'}
      </h1>

      <p class="font-body-md text-sm text-text-muted leading-relaxed max-w-md mx-auto mb-8">
        {#if isNotFound}
          Tautan yang kamu buka mungkin sudah dipindahkan atau tidak tersedia. Kamu bisa kembali ke beranda atau jelajahi katalog portofolio &amp; live demo.
        {:else}
          {page.error?.message || 'Silakan coba muat ulang beberapa saat lagi atau kembali ke beranda.'}
        {/if}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href="/"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-full font-label-bold text-sm hover:brightness-110 transition-all shadow-md"
        >
          <span class="material-symbols-outlined text-[18px]">home</span>
          Kembali ke Beranda
        </a>
        <a
          href="/portfolio"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-low text-on-surface border border-border-hairline px-6 py-3 rounded-full font-label-bold text-sm hover:bg-surface-container transition-colors"
        >
          <span class="material-symbols-outlined text-[18px]">folder_special</span>
          Lihat Portofolio
        </a>
      </div>
    </div>
  </main>

  <footer class="border-t border-border-hairline bg-surface-container-lowest py-6 px-4 text-center text-xs text-text-muted font-label-bold">
    <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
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
