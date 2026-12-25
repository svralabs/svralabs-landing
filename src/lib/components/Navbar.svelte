<script lang="ts">
    import { onMount } from 'svelte';
    import { gsap } from 'gsap';
    import { magneticButton, isReducedMotion } from '$lib/actions/gsapParallax';

    let y = $state(0);
    let lastY = 0;
    let isHidden = $state(false);
    let mobileMenuOpen = $state(false);
    let atTop = $derived(y <= 50);
    let desktopNavEl: HTMLElement;
    let mobileNavEl: HTMLElement;
    let isDark = $state(false);

    function toggleTheme() {
        isDark = !isDark;
        if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', isDark);
            try {
                localStorage.setItem('svralabs-theme', isDark ? 'dark' : 'light');
            } catch (_) {}
        }
    }

    onMount(() => {
        if (typeof window === 'undefined') return;
        isDark = document.documentElement.classList.contains('dark');
        if (isReducedMotion()) return;
        const targets = [desktopNavEl, mobileNavEl].filter(Boolean);
        if (targets.length === 0) return;

        const ctx = gsap.context(() => {
            gsap.from('.nav-shell-enter', {
                y: -22,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            });
            gsap.from('.nav-item-enter', {
                y: -10,
                opacity: 0,
                duration: 0.42,
                stagger: 0.04,
                delay: 0.08,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
            });
        });

        return () => ctx.revert();
    });
    
    $effect(() => {
        const currentY = y;
        const diff = currentY - lastY;

        if (currentY <= 100) {
            isHidden = false;
            lastY = currentY;
            return;
        }

        if (Math.abs(diff) >= 28) {
            if (diff > 0 && currentY > 250) {
                isHidden = true;
                mobileMenuOpen = false;
            } else if (diff < 0) {
                isHidden = false;
            }
            lastY = currentY;
        }
    });

    function navigateOrScroll(event: MouseEvent, targetId: string) {
        if (typeof window !== 'undefined' && window.location.pathname === '/') {
            event.preventDefault();
            mobileMenuOpen = false;
            const el = document.getElementById(targetId);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }
    }
</script>

<svelte:window bind:scrollY={y} />

<!-- Desktop Navbar -->
<nav bind:this={desktopNavEl} class="fixed left-1/2 -translate-x-1/2 top-4 w-[94%] max-w-6xl rounded-full border z-50 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] {isHidden ? '-translate-y-28 opacity-0 scale-95 pointer-events-none' : 'translate-y-0 opacity-100 scale-100'} {atTop ? 'bg-white/60 border-white/30 shadow-none backdrop-blur-md' : 'bg-white/90 border-white/50 shadow-[0px_20px_40px_rgba(17,24,39,0.08)] backdrop-blur-xl'} hidden md:block">
    <div class="nav-shell-enter flex justify-between items-center px-6 py-2.5">
        <a 
            class="nav-item-enter flex items-center" 
            href="/#hero"
            onclick={(e) => navigateOrScroll(e, 'hero')}
            aria-label="svralabs"
        >
            <img src="/logo.webp" alt="svralabs" width="776" height="250" fetchpriority="high" class="brand-logo h-6 lg:h-7 w-auto object-contain" />
        </a>

        <ul class="flex items-center gap-6 lg:gap-7">
            <li class="nav-item-enter">
                <a 
                    href="/#solusi" 
                    onclick={(e) => navigateOrScroll(e, 'solusi')}
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300"
                >
                    Solusi
                </a>
            </li>
            <li class="nav-item-enter">
                <a 
                    href="/#layanan" 
                    onclick={(e) => navigateOrScroll(e, 'layanan')}
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300"
                >
                    Layanan
                </a>
            </li>
            <li class="nav-item-enter">
                <a 
                    href="/portfolio" 
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300"
                >
                    Portofolio &amp; Demo
                </a>
            </li>
            <li class="nav-item-enter">
                <a 
                    href="/#harga" 
                    onclick={(e) => navigateOrScroll(e, 'harga')}
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300"
                >
                    Harga
                </a>
            </li>
            <li class="nav-item-enter">
                <a 
                    href="/#tentang-kami" 
                    onclick={(e) => navigateOrScroll(e, 'tentang-kami')}
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300"
                >
                    Tentang Kami
                </a>
            </li>
            <li class="nav-item-enter">
                <a 
                    href="/portfolio?category=has-demo" 
                    class="text-on-surface-variant font-label-bold hover:text-primary transition-colors duration-300 inline-flex items-center gap-1.5"
                >
                    Live Demo
                </a>
            </li>
        </ul>

        <div class="nav-item-enter flex items-center gap-2">
            <button
                type="button"
                onclick={toggleTheme}
                aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
                title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                class="w-9 h-9 rounded-full border border-border-hairline bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
                <span class="material-symbols-outlined text-[18px]">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <a 
                use:magneticButton 
                href="/#kontak" 
                onclick={(e) => navigateOrScroll(e, 'kontak')}
                class="bg-on-surface text-surface px-5 py-2 rounded-full font-label-bold text-xs lg:text-[13px] hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-md inline-flex items-center"
            >
                Konsultasi Gratis
            </a>
        </div>
    </div>
</nav>

<!-- Mobile Navbar -->
<nav bind:this={mobileNavEl} class="fixed left-4 right-4 top-4 z-50 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] {isHidden ? '-translate-y-24 opacity-0 scale-95 pointer-events-none' : 'translate-y-0 opacity-100 scale-100'} md:hidden">
    <div class="nav-shell-enter flex justify-between items-center rounded-2xl p-4 {atTop ? 'bg-white/80 border border-white/40 backdrop-blur-md' : 'bg-white/95 border border-border-hairline shadow-lg backdrop-blur-xl'}">
        <a 
            class="flex items-center" 
            href="/#hero"
            onclick={(e) => navigateOrScroll(e, 'hero')}
            aria-label="svralabs"
        >
            <img src="/logo.webp" alt="svralabs" width="776" height="250" fetchpriority="high" class="brand-logo h-6.5 w-auto object-contain" />
        </a>

        <div class="flex items-center gap-1.5">
            <button
                type="button"
                onclick={toggleTheme}
                aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
                class="w-9 h-9 rounded-full border border-border-hairline bg-surface-container-low text-on-surface flex items-center justify-center transition-colors"
            >
                <span class="material-symbols-outlined text-[18px]">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button 
                type="button"
                onclick={() => mobileMenuOpen = !mobileMenuOpen}
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
                class="p-2 text-on-surface rounded-xl hover:bg-surface-container transition-colors"
            >
                <span class="material-symbols-outlined text-2xl">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
        </div>
    </div>

    <!-- Mobile Drawer Menu -->
    {#if mobileMenuOpen}
        <div class="mt-2 bg-white/95 backdrop-blur-2xl border border-border-hairline rounded-2xl p-6 shadow-2xl flex flex-col gap-5 transition-all">
            <a 
                href="/#solusi" 
                onclick={(e) => navigateOrScroll(e, 'solusi')}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                Solusi
                <span class="material-symbols-outlined text-sm text-text-muted">chevron_right</span>
            </a>
            <a 
                href="/#layanan" 
                onclick={(e) => navigateOrScroll(e, 'layanan')}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                Layanan
                <span class="material-symbols-outlined text-sm text-text-muted">chevron_right</span>
            </a>
            <a 
                href="/portfolio" 
                onclick={() => mobileMenuOpen = false}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                Portofolio &amp; Demo
                <span class="material-symbols-outlined text-sm text-text-muted">chevron_right</span>
            </a>
            <a 
                href="/#harga" 
                onclick={(e) => navigateOrScroll(e, 'harga')}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                Harga
                <span class="material-symbols-outlined text-sm text-text-muted">chevron_right</span>
            </a>
            <a 
                href="/#tentang-kami" 
                onclick={(e) => navigateOrScroll(e, 'tentang-kami')}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                Tentang Kami
                <span class="material-symbols-outlined text-sm text-text-muted">chevron_right</span>
            </a>
            <a 
                href="/portfolio?category=has-demo" 
                onclick={() => mobileMenuOpen = false}
                class="font-label-bold text-on-surface text-lg py-1 border-b border-border-hairline/50 flex justify-between items-center"
            >
                <span class="inline-flex items-center gap-2">
                    Live Demo
                </span>
                <span class="material-symbols-outlined text-sm text-primary">arrow_forward</span>
            </a>

            <a 
                href="/#kontak" 
                onclick={(e) => navigateOrScroll(e, 'kontak')}
                class="mt-2 bg-on-surface text-surface text-center py-3.5 rounded-full font-label-bold text-base hover:bg-primary transition-colors shadow-md"
            >
                Konsultasi Gratis
            </a>
        </div>
    {/if}
</nav>
