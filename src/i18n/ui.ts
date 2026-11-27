// サイトの言語。韓国語・中国語を足すときは、ここに追加して各文言を訳す。
export const languages = { ja: '日本語', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const themeIds = ['nature', 'history', 'bases', 'language', 'life', 'music', 'folklore'] as const;
export type ThemeId = (typeof themeIds)[number];

export const ui = {
  ja: {
    siteName: 'おきなわ語り',
    tagline: 'うちなーんちゅが語る、沖縄の暮らし・自然・歴史・言葉。',
    intro:
      '沖縄には、地元の人しか知らない話がたくさんあります。ここは、ローカルガイドやおじいおばあから聞いた話を記録し、次の人へ語り継ぐための場所です。',
    nav: { home: 'トップ', themes: 'テーマ', map: '地図', about: 'このサイトについて' },
    latest: '新しい語り',
    allThemes: 'テーマから探す',
    narrator: '語り手',
    source: '元の話し手',
    heard: '聞いた時期・場所',
    region: '地域',
    era: '時代',
    words: 'この話に出てくる言葉',
    guideNotes: 'ガイドの方へ：話すときの要点と注意',
    aiTranslated: 'この文章はAIで翻訳しました。',
    sample: 'これは見本の記事です。本物の話に差し替えます。',
    otherLang: 'この話を他の言語で',
    storiesCount: (n: number) => `${n}話`,
    noStories: 'まだ話がありません。',
    mapIntro: '話の舞台を地図で探せます。拝所や生き物の場所は、守るためにわざと大まかな位置にしています。',
    tellGuide: 'ツアーで話すときは、「〇〇で聞いた話」と語り手を添えてください。',
    footer: '語りの権利は語り手にあります。転載や利用のご相談はお問い合わせください。',
  },
  en: {
    siteName: 'Okinawa Katari',
    tagline: 'Stories of Okinawan life, nature, history and language, told by Okinawans.',
    intro:
      'Okinawa holds countless stories that only locals know. This site records what local guides and elders have shared, so that others can carry them on.',
    nav: { home: 'Home', themes: 'Themes', map: 'Map', about: 'About' },
    latest: 'Latest stories',
    allThemes: 'Browse by theme',
    narrator: 'Told by',
    source: 'Originally heard from',
    heard: 'When and where it was heard',
    region: 'Area',
    era: 'Era',
    words: 'Uchinaaguchi words in this story',
    guideNotes: 'For guides: key points and cautions',
    aiTranslated: 'This text was translated from Japanese with AI.',
    sample: 'This is a sample entry and will be replaced with a real story.',
    otherLang: 'Read this story in',
    storiesCount: (n: number) => `${n} ${n === 1 ? 'story' : 'stories'}`,
    noStories: 'No stories yet.',
    mapIntro:
      'Find stories by where they took place. Sacred sites and wildlife locations are shown only approximately, to protect them.',
    tellGuide: 'When you share a story on a tour, please mention who told it.',
    footer: 'Each story belongs to its teller. Please contact us before reusing it.',
  },
} as const;

export const themes: Record<ThemeId, Record<Lang, { name: string; description: string }>> = {
  nature: {
    ja: { name: '生き物・自然', description: '海、森、植物、薬草、天気や季節の読み方' },
    en: { name: 'Nature & Wildlife', description: 'Sea, forest, plants, medicinal herbs, reading the weather and seasons' },
  },
  history: {
    ja: { name: '歴史', description: '琉球王国、沖縄戦、戦後、本土復帰' },
    en: { name: 'History', description: 'The Ryukyu Kingdom, the Battle of Okinawa, the postwar years, reversion' },
  },
  bases: {
    ja: { name: '基地と暮らし', description: '基地のそばで生きてきた人たちの話' },
    en: { name: 'Bases & Life', description: 'Lives lived alongside the military bases' },
  },
  language: {
    ja: { name: 'うちなーぐち', description: '島の言葉と、地域ごとの言い回し' },
    en: { name: 'Uchinaaguchi', description: 'The island language and its local expressions' },
  },
  life: {
    ja: { name: '暮らし', description: '食、仕事、年中行事、模合、家と集落' },
    en: { name: 'Daily Life', description: 'Food, work, yearly events, moai, homes and villages' },
  },
  music: {
    ja: { name: '音楽・芸能', description: '三線、民謡、エイサー、踊り' },
    en: { name: 'Music & Performing Arts', description: 'Sanshin, folk songs, eisa, dance' },
  },
  folklore: {
    ja: { name: '言い伝え・信仰', description: '御嶽、ユタ、キジムナー、しきたり' },
    en: { name: 'Folklore & Beliefs', description: 'Utaki, yuta, kijimuna, customs' },
  },
};

export function langPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export function url(lang: Lang, path = '') {
  return `/${lang}/${path}`.replace(/\/+$/, '') + '/';
}
