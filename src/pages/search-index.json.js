import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('blog');
  const index = posts.map((post) => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description || '',
    pubDate: post.data.pubDate,
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
