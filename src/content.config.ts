import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categoryIds = ['places', 'music', 'food', 'culture', 'nature', 'history'] as const;

// 読みもの（記事）。ファイルは src/content/articles/<言語>/<記事のID>.md
// 同じ記事の各言語版は同じファイル名にする。写真は src/assets/photos/ に置く。
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string(), // 見出しの下のリード文（2〜3行）
      category: z.enum(categoryIds),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string().optional(),
      author: z.string().default('kanaha'),
      region: z.string().optional(),
      location: z.object({ lat: z.number(), lng: z.number() }).optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false), // トップの表紙にする記事
      translatedByAI: z.boolean().default(false),
      sample: z.boolean().default(false),
      published: z.coerce.date(),
    }),
});

// うちなんちゅから学ぶ（語り）。一人の語りを記録したもの。
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.enum(categoryIds),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      region: z.string(),
      place: z.string().optional(),
      // 拝所や希少な生き物の場所は、わざと市町村の中心などにぼかす。
      location: z.object({ lat: z.number(), lng: z.number() }).optional(),
      era: z.string().optional(),
      narrator: z.string(), // 語り手（再話の場合は再話した人）
      source: z.string().optional(), // 元の話し手（名前は出さず、地域と世代だけ）
      heard: z.string().optional(),
      words: z
        .array(z.object({ term: z.string(), reading: z.string().optional(), meaning: z.string() }))
        .default([]),
      guideNotes: z.array(z.string()).default([]),
      translatedByAI: z.boolean().default(false),
      sample: z.boolean().default(false),
      published: z.coerce.date(),
    }),
});

export const collections = { articles, stories };
