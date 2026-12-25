<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import HeroSection from '$lib/components/HeroSection.svelte';
  import TrustBrandSection from '$lib/components/TrustBrandSection.svelte';
  import SolutionCategorySection from '$lib/components/SolutionCategorySection.svelte';
  import MissionSection from '$lib/components/MissionSection.svelte';
  import FeaturesSection from '$lib/components/FeaturesSection.svelte';
  import PlatformWorkflowSection from '$lib/components/PlatformWorkflowSection.svelte';
  import PlatformSecuritySection from '$lib/components/PlatformSecuritySection.svelte';
  import CoreServicesSection from '$lib/components/CoreServicesSection.svelte';
  import PricingSection from '$lib/components/PricingSection.svelte';
  import TestimonialSection from '$lib/components/TestimonialSection.svelte';
  import BlogSection from '$lib/components/BlogSection.svelte';
  import Footer from '$lib/components/Footer.svelte';

  onMount(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Recalculate all ScrollTrigger positions after pinned #solusi injects spacer height
    ScrollTrigger.refresh();

    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      alive = false;
    };
  });
</script>

<svelte:head>
  <title>Svralabs | Jasa Pembuatan Website, Landing Page &amp; Sistem Bisnis Pekalongan</title>
  <meta name="description" content="Svralabs adalah jasa pembuatan website, landing page, sistem kasir POS, rekam medis EMR, dan software kustom di Pekalongan untuk UMKM hingga instansi." />
  <meta property="og:title" content="Svralabs | Jasa Pembuatan Website, Landing Page &amp; Sistem Bisnis Pekalongan" />
  <meta property="og:description" content="Pembuatan website company profile, landing page konversi, kasir POS, dan aplikasi kustom di Pekalongan. Konsultasi gratis dan demo live tersedia." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.svralabs.com/" />
  <meta property="og:image" content="https://www.svralabs.com/logo.png" />
  <link rel="canonical" href="https://www.svralabs.com/" />
  <link rel="preload" as="image" href="/blue_sky_bg_1786188871421.webp" fetchpriority="high" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Svralabs",
    "description": "Jasa pembuatan website, landing page, sistem kasir POS, rekam medis EMR faskes, manajemen stok gudang, dan custom software di Pekalongan.",
    "url": "https://www.svralabs.com",
    "telephone": "+6285158418944",
    "email": "svralabs@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Perum BRD Residence Blok K3 No. 9, Pringrejo, Pekalongan Barat",
      "addressLocality": "Kota Pekalongan",
      "addressRegion": "Jawa Tengah",
      "postalCode": "51116",
      "addressCountry": "ID"
    },
    "sameAs": [
      "https://www.threads.com/@svralabs",
      "https://github.com/svralabs"
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "17:00"
      }
    ],
    "areaServed": [
      { "@type": "City", "name": "Kota Pekalongan" },
      { "@type": "AdministrativeArea", "name": "Kabupaten Pekalongan" },
      { "@type": "AdministrativeArea", "name": "Batang" },
      { "@type": "AdministrativeArea", "name": "Pemalang" },
      { "@type": "City", "name": "Kota Tegal" },
      { "@type": "AdministrativeArea", "name": "Kabupaten Tegal" },
      { "@type": "AdministrativeArea", "name": "Brebes" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Layanan Svralabs Pekalongan",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Jasa Pembuatan Website Pekalongan", "url": "https://www.svralabs.com/jasa-pembuatan-website-pekalongan" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Jasa Landing Page Pekalongan", "url": "https://www.svralabs.com/jasa-landing-page-pekalongan" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sistem Kasir POS & Operasional Bisnis", "url": "https://www.svralabs.com/portfolio" } }
      ]
    }
  })}<\/script>`}
</svelte:head>

<div class="bg-surface text-on-surface antialiased min-h-screen font-body-md selection:bg-primary-container selection:text-on-primary-container">
  <main>
    <HeroSection />
    <TrustBrandSection />
    <SolutionCategorySection />
    <MissionSection />
    <FeaturesSection />
    <PlatformWorkflowSection />
    <PlatformSecuritySection />
    <CoreServicesSection />
    <PricingSection />
    <TestimonialSection />
    <BlogSection />
  </main>
  <Footer />
</div>
