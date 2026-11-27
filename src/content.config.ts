import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 一つの「語り（一話）」。ファイルは src/content/stories/<言語>/<話のID>.md
// 同じ話の日本語版と英語版は、同じファイル名（話のID）にする。
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // 3行程度の要約
    themes: z.array(z.enum(['nature', 'history', 'bases', 'language', 'life', 'music', 'folklore'])),
    tags: z.array(z.string()).default([]),
    region: z.string(), // 市町村など（例：本部町）
    place: z.string().optional(), // 場所の名前
    // 地図用の位置。拝所や希少な生き物の場所は、わざと市町村の中心などにぼかす。
    location: z.object({ lat: z.number(), lng: z.number() }).optional(),
    era: z.string().optional(), // 話の時代（例：戦前、復帰前）
    narrator: z.string(), // 語り手（再話の場合は再話した人）
    source: z.string().optional(), // 元の話し手（名前は出さず、地域と世代だけ）
    heard: z.string().optional(), // いつ・どこで聞いたか
    words: z
      .array(z.object({ term: z.string(), reading: z.string().optional(), meaning: z.string() }))
      .default([]),
    guideNotes: z.array(z.string()).default([]), // ガイド向け：話すときの要点と注意
    translatedByAI: z.boolean().default(false),
    sample: z.boolean().default(false), // 見本データ（本物の話に差し替える）
    published: z.coerce.date(),
  }),
});

export const collections = { stories };
