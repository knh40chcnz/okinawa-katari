// サイトの言語。韓国語・中国語を足すときは、ここに追加して各文言を訳す。
export const languages = { ja: '日本語', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const categoryIds = ['places', 'music', 'food', 'culture', 'nature', 'history'] as const;
export type CategoryId = (typeof categoryIds)[number];

export const ui = {
  ja: {
    siteName: 'わったーのうちなー',
    siteNameSub: 'OUR OKINAWA',
    tagline: '沖縄を、学ぶ。',
    marquee: '沖縄を、学ぶ。　わったーのうちなー　',
    intro: 'お揃いのTシャツを着てビーチで写真を撮って、国際通りや美ら海水族館をめぐる。それもいいけれど、沖縄はもっと深くて、切なくて、あたたかい。|そんな沖縄を知る人の輪を広げたい。それが「わったーのうちなー（わたしたちの沖縄）」です。',
    nav: { voices: 'うちなんちゅから学ぶ', read: '記事', places: '次に行きたい場所', about: 'About us' },
    pickTitle: 'どれを読もう？',
    pickSub: '横にめくって、気になる一篇を。',
    voicesTitle: 'うちなんちゅから学ぶ',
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
    mapIntro: '代表的な観光地ではない、地元の人が好きな場所を地図から探せます。拝所や生き物のいる場所は、守るためにわざと大まかな位置にしています。',
    related: 'あわせて読みたい',
    footer: '語りと写真の権利は語り手・撮影者にあります。転載や利用のご相談はお問い合わせください。',
  },
  en: {
    siteName: 'Wattaa no Uchinaa',
    siteNameSub: 'OUR OKINAWA',
    tagline: 'Learn Okinawa.',
    marquee: 'Learn Okinawa.  Wattaa no Uchinaa  ',
    intro: 'Matching T-shirts and beach photos, Kokusai Street and the Churaumi Aquarium. That is fine too, but Okinawa runs deeper: it is more bittersweet, and warmer.|We want to widen the circle of people who know that Okinawa. That is Wattaa no Uchinaa, “our Okinawa.”',
    nav: { voices: 'Learn from Okinawans', read: 'Articles', places: 'Places to Go Next', about: 'About us' },
    pickTitle: 'What to read next?',
    pickSub: 'Flip through and pick one.',
    voicesTitle: 'Learn from Okinawans',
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
    mapIntro: 'Find spots locals love, away from the usual sights, on the map. Sacred sites and wildlife locations are shown only approximately, to protect them.',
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
