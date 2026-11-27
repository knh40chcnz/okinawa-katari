import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

export type Story = CollectionEntry<'stories'>;

export function slugOf(story: Story) {
  return story.id.split('/').slice(1).join('/');
}

export function langOf(story: Story) {
  return story.id.split('/')[0] as Lang;
}

export async function getStories(lang: Lang) {
  const all = await getCollection('stories');
  return all
    .filter((s) => langOf(s) === lang)
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export async function translationsOf(story: Story) {
  const all = await getCollection('stories');
  const slug = slugOf(story);
  return all.filter((s) => slugOf(s) === slug && s.id !== story.id);
}
