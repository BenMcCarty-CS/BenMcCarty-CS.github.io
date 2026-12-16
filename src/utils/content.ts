import { getCollection, type CollectionEntry } from 'astro:content';

const showDrafts = import.meta.env.DEV;

/** Published blog posts, newest first. Drafts are included only in dev. */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
    const posts = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
    return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Projects sorted by `order`, then newest `date`. Drafts are included only in dev. */
export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
    const projects = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
    return projects.sort(
        (a, b) =>
            a.data.order - b.data.order ||
            (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0),
    );
}

/** Setup machines sorted by `order`. */
export async function getSetup(): Promise<CollectionEntry<'setup'>[]> {
    const machines = await getCollection('setup');
    return machines.sort((a, b) => a.data.order - b.data.order);
}
