import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('blog')).filter(p => !p.data.draft);
  return rss({
    title: 'Giovanni Fabbretti', description: 'Notes on engineering, performance and formal methods.',
    site: context.site,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
  });
}
