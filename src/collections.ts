import { getCollection } from 'astro:content';

export const labels = { 'case-studies': 'Case studies', writing: 'Writing', projects: 'Projects' };

export async function publications() {
  const [studies, writing] = await Promise.all([
    getCollection('case-studies', ({ data }) => !data.draft),
    getCollection('writing', ({ data }) => !data.draft),
  ]);
  return [...studies, ...writing].sort((a,b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function publishedSections() {
  return Promise.all((['case-studies', 'writing', 'projects'] as const).map(async (name) => ({
    name,
    entries: (await getCollection(name, ({ data }) => !data.draft))
      .sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0)
        || a.data.title.localeCompare(b.data.title))
  })));
}
