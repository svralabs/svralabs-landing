<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { magneticButton, idleFloat, sectionLayeredParallax, isReducedMotion } from '$lib/actions/gsapParallax';

  let footerRoot: HTMLElement;
  let headlineEl: HTMLElement;

  function navigateOrScroll(event: MouseEvent, targetId: string) {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      event.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  onMount(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRoot,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
        defaults: { ease: 'power2.out' },
      });

      // 1. CTA Card: Smooth Rise
      entranceTl.fromTo(
        '.footer-cta-card',
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' },
        0.05
      );

      // 2. Kicker Badge: Smooth Fade & Rise
      entranceTl.fromTo(
        '.footer-kicker',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        0.15
      );

      // 3. Headline Masked Kinetic Words
      const words = headlineEl ? headlineEl.querySelectorAll('.footer-word') : [];
      if (words.length > 0) {
        entranceTl.fromTo(
          words,
          { opacity: 0, y: '115%' },
          { opacity: 1, y: '0%', duration: 0.85, stagger: 0.035, ease: 'power3.out' },
          0.3
        );
      }

      // 4. Description & WA Button Pop
      entranceTl.fromTo(
        '.footer-desc, .footer-wa-btn',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: 'power2.out' },
        0.5
      );

      // 5. Navigation & Legal Footer
      entranceTl.fromTo(
        '.footer-nav-section',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        0.65
      );
    }, footerRoot);

    return () => ctx.revert();
  });
</script>

<!-- Footer with Integrated CTA & Navigation -->
<footer
  id="kontak"
  bind:this={footerRoot}
  aria-labelledby="footer-heading"
  use:sectionLayeredParallax={{ bgSpeed: 1.0, contentSpeed: 1.0, fgSpeed: -1.0 }}
  class="w-full relative flex flex-col justify-between items-center pt-14 pb-8 px-gutter overflow-hidden bg-surface-container-lowest text-on-surface rounded-t-[32px] sm:rounded-t-[40px] md:rounded-t-[52px] border-t border-slate-200/90 shadow-[0_-30px_70px_-15px_rgba(0,0,0,0.15),0_-10px_30px_-5px_rgba(0,105,72,0.06)] perspective-grid z-[90]"
>
  <h2 class="sr-only" id="footer-heading">Kontak dan Footer</h2>

  <!-- Background Layer (data-depth="bg") -->
  <div data-depth="bg" class="absolute inset-0 z-0 pointer-events-none opacity-20">
    <div class="absolute top-1/4 left-1/3 w-80 h-80 glow-orb-primary rounded-full"></div>
    <div class="absolute bottom-16 right-1/4 w-80 h-80 glow-orb-primary-fixed rounded-full"></div>
  </div>

  <!-- Section Depth Stage: Scales and fades smoothly for 3D page transitions -->
  <div class="section-depth-stage w-full max-w-6xl mx-auto flex flex-col justify-between flex-grow relative z-10 gap-10">
    
    <!-- CTA Card Section -->
    <div class="footer-cta-card relative w-full rounded-[28px] overflow-hidden bg-gradient-to-br from-[#111827] via-[#162130] to-[#0d131d] text-surface border border-white/10 shadow-2xl p-7 md:p-11 text-center will-change-transform">
      
      <!-- Gentle Animated Atmospheric Glow Orbs (data-depth="bg") -->
      <div data-depth="bg" class="absolute inset-0 pointer-events-none">
        <div
          use:idleFloat={{ y: 12, duration: 6 }}
          class="absolute top-6 left-1/4 w-72 h-72 glow-orb-primary rounded-full pointer-events-none"
        ></div>
        <div
          use:idleFloat={{ y: -12, duration: 7, delay: 1 }}
          class="absolute bottom-6 right-1/4 w-72 h-72 glow-orb-primary-fixed-dim rounded-full pointer-events-none"
        ></div>
      </div>

      <div class="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <!-- Top Tag (data-depth="foreground") -->
        <div data-depth="foreground" class="footer-kicker inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/20 mb-5 shadow-sm select-none">
          <span class="font-label-sm text-label-sm uppercase tracking-widest text-white/90 font-label-bold">KONSULTASI GRATIS</span>
        </div>

        <!-- Headline & Subtitle (data-depth="content") -->
        <div data-depth="content">
          <h2
            bind:this={headlineEl}
            class="footer-headline font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-white mb-4 leading-tight tracking-tight"
          >
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block">Siap</span></span>
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block">bikin</span></span>
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block">operasional</span></span>
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block">usahamu</span></span>
            <br class="hidden md:block" />
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block">berjalan</span></span>
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block italic text-primary-fixed font-light">rapi</span></span>
            <span class="inline-block overflow-hidden align-top"><span class="footer-word inline-block italic text-primary-fixed font-light">otomatis?</span></span>
          </h2>

          <p class="footer-desc font-body-lg text-body-lg text-white/75 mb-7 max-w-xl mx-auto leading-relaxed">
            Ceritakan kendala harian usahamu. Kami bantu susun sistem yang pas, jelas biayanya, dan langsung bisa dipakai tim.
          </p>
        </div>

        <!-- Magnetic CTA (data-depth="foreground") -->
        <div data-depth="foreground" class="footer-wa-btn">
          <a
            use:magneticButton={{ strength: 16 }}
            href="https://wa.me/6285158418944?text=Halo%20Svralabs,%20saya%20ingin%20konsultasi%20mengenai%20sistem%20digitalisasi%20bisnis."
            target="_blank"
            rel="noopener noreferrer"
            class="bg-primary text-on-primary font-label-bold text-sm py-3.5 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-primary/30 inline-flex items-center gap-2 hover:brightness-110 cursor-pointer"
          >
            <span class="material-symbols-outlined text-[20px]">chat</span>
            Jadwalkan Konsultasi Gratis
          </a>
        </div>
      </div>
    </div>

    <!-- Navigation & Newsletter (data-depth="content") -->
    <div data-depth="content" class="footer-nav-section w-full flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-8">
      
      <!-- Brand Info & Newsletter -->
      <div class="flex flex-col gap-6 max-w-sm">
        <a
          aria-label="svralabs Home"
          class="flex items-center"
          href="/#hero"
          onclick={(e) => navigateOrScroll(e, 'hero')}
        >
          <img src="/logo.webp" alt="svralabs" width="776" height="250" loading="lazy" decoding="async" class="brand-logo h-8 w-auto object-contain" />
        </a>

        <p class="font-body-md text-sm text-text-muted leading-relaxed">
          Partner digitalisasi untuk bisnis yang mau tumbuh. Sistem kasir, rekam medis klinik, laundry, dan sistem kustom di Pekalongan.
        </p>

        <div>
          <h3 class="font-body-md text-sm font-semibold text-on-surface mb-3">Butuh estimasi cepat?</h3>
          <p class="font-body-md text-xs text-text-muted leading-relaxed mb-3">
            Kirim kebutuhan singkat lewat WhatsApp tanpa mengisi form panjang.
          </p>
          <div class="flex flex-wrap gap-2">
            <a
              use:magneticButton={{ strength: 8 }}
              href="https://wa.me/6285158418944?text=Halo%20Svralabs%2C%20saya%20ingin%20tanya%20estimasi%20sistem%20atau%20website."
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-on-surface px-4 py-2 text-xs font-semibold text-surface hover:bg-primary transition-colors duration-200 font-body-md"
            >
              <span class="material-symbols-outlined text-[15px]">chat</span>
              Chat WhatsApp
            </a>
            <a
              href="/portfolio"
              class="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-4 py-2 text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors duration-200 font-body-md"
            >
              Katalog Demo
            </a>
          </div>
        </div>
      </div>

      <!-- Navigation Columns -->
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
        <div>
          <h3 class="font-body-md text-sm font-semibold uppercase tracking-wider text-on-surface mb-4">Navigasi</h3>
          <ul class="space-y-3 font-body-md text-sm">
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/#hero" onclick={(e) => navigateOrScroll(e, 'hero')}>Beranda</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/#solusi" onclick={(e) => navigateOrScroll(e, 'solusi')}>Solusi</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/#layanan" onclick={(e) => navigateOrScroll(e, 'layanan')}>Layanan</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/portfolio">Portofolio &amp; Demo</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/#harga" onclick={(e) => navigateOrScroll(e, 'harga')}>Harga &amp; Paket</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/#tentang-kami" onclick={(e) => navigateOrScroll(e, 'tentang-kami')}>Tentang Kami</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors flex items-center gap-1.5" href="https://demo.svralabs.com" target="_blank" rel="noopener noreferrer">Live Demo Hub <span class="material-symbols-outlined text-[13px]">open_in_new</span></a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-body-md text-sm font-semibold uppercase tracking-wider text-on-surface mb-4">Portofolio &amp; Demo</h3>
          <ul class="space-y-3 font-body-md text-sm">
            <li><a class="text-primary font-bold hover:underline inline-flex items-center gap-1 whitespace-nowrap" href="/portfolio">Semua Project &amp; Demo <span class="material-symbols-outlined text-[14px]">arrow_forward</span></a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/project/puskesmas-wonokerto">Puskesmas Wonokerto (EMR)</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/project/pos-wonopringgo">Toko Konveksi Wonopringgo</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/project/kopi-seruni">Toko Kopi Seruni (POS F&amp;B)</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/project/laundry">SVRA Laundry Solutions</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/project/purchasing-garwo">Warmindo Garwo Purchasing</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="/portfolio?scope=landing">Katalog Website &amp; Landing Page</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-body-md text-sm font-semibold uppercase tracking-wider text-on-surface mb-4">Kontak</h3>
          <ul class="space-y-3 font-body-md text-sm">
            <li><a class="text-text-muted hover:text-primary transition-colors" href="https://wa.me/6285158418944" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a class="text-text-muted hover:text-primary transition-colors" href="mailto:svralabs@gmail.com">svralabs@gmail.com</a></li>
            <li class="text-text-muted text-xs leading-relaxed mt-2">Pekalongan, Jawa Tengah, Indonesia</li>
          </ul>
        </div>
      </div>

    </div>

  </div>

  <!-- Compact Local Services Discovery Strip (Internal SEO Linking) -->
  <div class="w-full max-w-6xl mx-auto pt-5 mt-2 border-t border-border-hairline/50 relative z-10">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text-muted">
      <span class="font-mono text-[10px] uppercase tracking-wider text-on-surface font-semibold mr-1">Layanan Pekalongan:</span>
      <a href="/software-house-pekalongan" class="hover:text-primary transition-colors">Software House Pekalongan</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-pembuatan-website-pekalongan" class="hover:text-primary transition-colors">Jasa Pembuatan Website</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-landing-page-pekalongan" class="hover:text-primary transition-colors">Jasa Landing Page</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-website-batik-konveksi-pekalongan" class="hover:text-primary transition-colors">Website Batik &amp; Konveksi</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-toko-online-umkm-pekalongan" class="hover:text-primary transition-colors">Toko Online UMKM</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-website-company-profile-pekalongan" class="hover:text-primary transition-colors">Company Profile</a>
      <span class="text-text-muted/30">·</span>
      <a href="/jasa-aplikasi-kasir-pekalongan" class="hover:text-primary transition-colors">Aplikasi Kasir POS</a>
    </div>
  </div>

  <!-- Bottom Legal Strip (Kept outside section-depth-stage for accessible 100% contrast & zero opacity degradation) -->
  <div class="w-full max-w-6xl mx-auto pt-6 mt-6 border-t border-border-hairline/70 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-700 relative z-10 gap-4">
    <p class="text-slate-700 font-medium">&copy; {new Date().getFullYear()} Svralabs. Hak cipta dilindungi.</p>
    <div class="flex gap-6">
      <a href="/privasi" class="text-slate-700 font-medium hover:text-primary transition-colors">Privasi &amp; Syarat Ketentuan</a>
    </div>
  </div>
</footer>
