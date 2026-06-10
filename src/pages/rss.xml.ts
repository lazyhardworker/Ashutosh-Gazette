import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts.ts';

export async function GET({ site }: { site: URL }) {
  const posts = await getCollection('blog');
  const items = posts.map((post) => {
    const url = new URL(`/blog/${post.slug}/`, site).toString();
    return {
      title: post.data.title ?? 'Untitled',
      link: url,
      description: post.data.description ?? '',
      pubDate: post.data.pubDate ? new Date(post.data.pubDate).toUTCString() : new Date().toUTCString(),
    };
  });

    const siteUrl = site.href;
    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE_TITLE}</title>
    <link>${siteUrl}</link>
    <description>${SITE_DESCRIPTION}</description>
    ${items
      .map(
        (i) => `
    <item>
      <title>${i.title}</title>
      <link>${i.link}</link>
      <description>${i.description}</description>
      <pubDate>${i.pubDate}</pubDate>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml',
    },
  });
}
