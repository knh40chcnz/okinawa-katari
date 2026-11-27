import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

export type Story = CollectionEntry<'stories'>;
export type Article = CollectionEntry<'articles'>;
type Entry = Story | Article;

export const slugOf = (e: Entry) => e.id.split('/').slice(1).join('/');
export const langOf = (e: Entry) => e.id.split('/')[0] as Lang;
const byDate = (a: Entry, b: Entry) => b.data.published.getTime() - a.data.published.getTime();

export async function getStories(lang: Lang) {
  return (await getCollection('stories')).filter((s) => langOf(s) === lang).sort(byDate);
}
export async function getArticles(lang: Lang) {
  return (await getCollection('articles')).filter((s) => langOf(s) === lang).sort(byDate);
}
export async function translationsOf(e: Entry) {
  const all = e.collection === 'stories' ? await getCollection('stories') : await getCollection('articles');
  return (all as Entry[]).filter((s) => slugOf(s) === slugOf(e) && s.id !== e.id);
}
