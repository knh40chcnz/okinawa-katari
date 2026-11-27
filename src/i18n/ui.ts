// サイトの言語。韓国語・中国語を足すときは、ここに追加して各文言を訳す。
export const languages = { ja: '日本語', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const categoryIds = ['places', 'music', 'food', 'culture', 'nature', 'history'] as const;
export type CategoryId = (typeof categoryIds)[number];

export const ui = {
  ja: {
    siteName: 'おきなわ語り',
    siteNameSub: 'OKINAWA KATARI',
    tagline: '島の人が知っている沖縄を、読む。',
    intro: '観光ガイドには載らない場所、古くから続く音、おじいおばあの記憶。うちなーんちゅが知っている沖縄を、少しずつ綴るマガジンです。',
    nav: { read: '読みもの', voices: 'ウチナンチュに聞く', map: '地図', about: 'このサイトについて' },
    pickTitle: 'どれを読もう？',
    pickSub: '横にめくって、気になる一篇を。',
    voicesTitle: 'ウチナンチュに聞く',
    voicesSub: '地元のガイドや、おじいおばあが語ってくれた話の記録。',
    voicesMore: '語りをすべて読む',
    latest: '新しい記事',
    readMore: 'もっと読む',
    byline: '文・写真',
    narrator: '語り手',
    source: '元の話し手',
    heard: '聞いた時期・場所',
    region: '地域',
    era: '時代',
    words: 'この話に出てくる言葉',
    guideNotes: 'ガイドの方へ：話すときの要点と注意',
    tellGuide: 'ツアーで話すときは、「〇〇で聞いた話」と語り手を添えてください。',
    aiTranslated: 'この文章はAIで翻訳しました。',
    sample: 'これは見本の記事です。本物の記事に差し替えます。',
    otherLang: 'この記事を他の言語で',
    count: (n: number) => `${n}本`,
    none: 'まだ記事がありません。',
    mapIntro: '記事と語りの舞台を地図で探せます。拝所や生き物の場所は、守るためにわざと大まかな位置にしています。',
    related: 'あわせて読みたい',
    footer: '語りと写真の権利は語り手・撮影者にあります。転載や利用のご相談はお問い合わせください。',
  },
  en: {
    siteName: 'Okinawa Katari',
    siteNameSub: 'STORIES FROM THE ISLANDS',
    tagline: 'Read the Okinawa that islanders know.',
    intro: 'Places no guidebook mentions, sounds that have carried on for centuries, memories of the island’s elders. A magazine of the Okinawa that Okinawans know, written a little at a time.',
    nav: { read: 'Read', voices: 'Voices of Okinawa', map: 'Map', about: 'About' },
    pickTitle: 'What to read next?',
    pickSub: 'Flip through and pick one.',
    voicesTitle: 'Voices of Okinawa',
    voicesSub: 'Stories shared by local guides and island elders, recorded as they told them.',
    voicesMore: 'All voices',
    latest: 'Latest',
    readMore: 'More',
    byline: 'Words & photos',
    narrator: 'Told by',
    source: 'Originally heard from',
    heard: 'When and where it was heard',
    region: 'Area',
    era: 'Era',
    words: 'Uchinaaguchi words in this story',
    guideNotes: 'For guides: key points and cautions',
    tellGuide: 'When you share a story on a tour, please mention who told it.',
    aiTranslated: 'This text was translated from Japanese with AI.',
    sample: 'This is a sample entry and will be replaced with a real one.',
    otherLang: 'Read this in',
    count: (n: number) => `${n}`,
    none: 'Nothing here yet.',
    mapIntro: 'Find articles and stories by where they took place. Sacred sites and wildlife locations are shown only approximately, to protect them.',
    related: 'Read next',
    footer: 'Stories and photos belong to their tellers and photographers. Please contact us before reusing them.',
  },
} as const;

export const categories: Record<CategoryId, Record<Lang, { name: string; label: string; description: string }>> = {
  places: {
    ja: { name: '旅する', label: 'PLACES', description: 'ちょっとマイナーな、次に訪れたい場所' },
    en: { name: 'Places', label: 'PLACES', description: 'Lesser-known places to visit next' },
  },
  music: {
    ja: { name: '聴く', label: 'MUSIC', description: '古典音楽、民謡、三線、エイサー' },
    en: { name: 'Music', label: 'MUSIC', description: 'Classical music, folk songs, sanshin, eisa' },
  },
  food: {
    ja: { name: '食べる', label: 'FOOD', description: '家庭の味、市場、季節の食' },
    en: { name: 'Food', label: 'FOOD', description: 'Home cooking, markets, seasonal food' },
  },
  culture: {
    ja: { name: '暮らす', label: 'CULTURE', description: '言葉、行事、しきたり、信仰' },
    en: { name: 'Culture', label: 'CULTURE', description: 'Language, festivals, customs, beliefs' },
  },
  nature: {
    ja: { name: '自然', label: 'NATURE', description: '海、森、生き物、季節の読み方' },
    en: { name: 'Nature', label: 'NATURE', description: 'Sea, forest, wildlife, reading the seasons' },
  },
  history: {
    ja: { name: '歴史', label: 'HISTORY', description: '琉球、沖縄戦、戦後、基地と暮らし' },
    en: { name: 'History', label: 'HISTORY', description: 'Ryukyu, the war, the postwar years, life with the bases' },
  },
};

export function langPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export function url(lang: Lang, path = '') {
  return `/${lang}/${path}`.replace(/\/+$/, '') + '/';
}

export function formatDate(d: Date, lang: Lang) {
  return lang === 'ja'
    ? `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
