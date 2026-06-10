import { getCollection } from 'astro:content';

// Astro page endpoint for /sitemap.xml
export async function GET({ request }: { request: Request }) {
  // Determine site origin from the incoming request
  const site = new URL(request.url).origin;

  // List of static pages (add or remove as needed)
  const staticUrls = ['/', '/about/', '/blog/', '/contact/'];

  // Dynamic blog post URLs from the content collection
  const posts = await getCollection('blog');
  const postUrls = posts.map((post) => `/blog/${post.slug}/`);

  const allUrls = [...staticUrls, ...postUrls];

  // Build XML entries for each URL
  const urlsXml = allUrls
    .map(
      (path) => `
  <url>
    <loc>${new URL(path, site).toString()}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlsXml}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
