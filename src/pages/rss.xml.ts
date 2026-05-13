import rss from '@astrojs/rss';
import { publications } from '../collections';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const entries = await publications();

  return rss({
    title: 'John Michael Miguel',
    description: 'Case studies and writing.',
    site: context.site!,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: `/${entry.collection}/${entry.id}/`,
    })),
  });
}
