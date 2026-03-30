import { getCollection } from 'astro:content';

export async function publishedSections() {
  return Promise.all((['writing', 'projects'] as const).map(async (name) => ({
    name,
    entries: (await getCollection(name, ({ data }) => !data.draft))
      .sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0)
        || a.data.title.localeCompare(b.data.title))
  })));
}
