import { error } from '@sveltejs/kit';
import { articles } from '$lib/data/articles';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
  return articles.map((a) => ({ slug: a.slug }));
};

export const load: PageLoad = ({ params }) => {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) {
    throw error(404, `Artikel "${params.slug}" tidak ditemukan.`);
  }
  const related = articles.filter((a) => a.slug !== article.slug);
  return { article, related };
};
