import { portfolioItems } from '$lib/data/portfolio';
import { articles } from '$lib/data/articles';

export const prerender = true;

const BASE = 'https://www.svralabs.com';

export function GET() {
  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/jasa-pembuatan-website-pekalongan', priority: '0.95', changefreq: 'monthly' },
    { path: '/jasa-landing-page-pekalongan', priority: '0.95', changefreq: 'monthly' },
    { path: '/jasa-aplikasi-kasir-pekalongan', priority: '0.95', changefreq: 'monthly' },
    { path: '/software-house-pekalongan', priority: '0.95', changefreq: 'monthly' },
    { path: '/jasa-website-batik-konveksi-pekalongan', priority: '0.9', changefreq: 'monthly' },
    { path: '/jasa-toko-online-umkm-pekalongan', priority: '0.9', changefreq: 'monthly' },
    { path: '/jasa-website-company-profile-pekalongan', priority: '0.9', changefreq: 'monthly' },
    { path: '/portfolio', priority: '0.9', changefreq: 'weekly' },
    { path: '/privasi', priority: '0.3', changefreq: 'yearly' }
  ];

  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    ...staticRoutes.map(
      (r) => `  <url>
    <loc>${BASE}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    ),
    ...portfolioItems.map(
      (item) => `  <url>
    <loc>${BASE}/project/${item.slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    ),
    ...articles.map(
      (article) => `  <url>
    <loc>${BASE}/blog/${article.slug}</loc>
    <lastmod>${article.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
    )
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'max-age=3600'
    }
  });
}
