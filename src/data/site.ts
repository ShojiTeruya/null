export type Lang = 'ja' | 'en';
export const langs: Lang[] = ['ja', 'en'];

export const SITE_URL = 'https://shoji-null.art';
export const SITE_NAME = '瑛彌 翔弛 | Shoji Teruya';

export const site = {
  email: 'armo11at07st@gmail.com',
  instagram: 'https://www.instagram.com/shojit00/',
  name: { ja: '瑛彌 翔弛', en: 'Shoji Teruya' },
} as const;

/** ステートメント（トップと略歴ページで使用）。改行は \n */
export const statement: Record<Lang, string> = {
  ja: '境界に指を置く。\n詩で、小説で、写真で、漆で。\n触れたものの輪郭がほどける、その遅さのなかに言葉を置く。',
  en: 'I work at the threshold—through poetry, fiction, photography, and urushi—placing words in the slow undoing of contours.',
};

/** 選出・掲載歴（新しい順）。note は「審査通過」「掲載」などの区分 */
export const recognition: { year: number; title: Record<Lang, string>; note: Record<Lang, string> }[] = [
  {
    year: 2026,
    title: { ja: 'KYOTOGRAPHIE 2026 ポートフォリオレビュー', en: 'KYOTOGRAPHIE 2026 Portfolio Review' },
    note: { ja: '審査通過', en: 'Selected' },
  },
  {
    year: 2025,
    title: {
      ja: 'LensCulture Critics’ Choice 2025 Competition Gallery',
      en: 'LensCulture Critics’ Choice 2025 Competition Gallery',
    },
    note: { ja: '掲載', en: 'Selected' },
  },
];

export const ui = {
  ja: {
    siteTitle: '瑛彌 翔弛 | Shoji Teruya — 詩・小説・写真・漆芸',
    description:
      '詩・小説・写真・漆芸を手がけるアーティスト、瑛彌翔弛のポートフォリオ。境界に指を置き、触れたものの輪郭がほどける遅さのなかに言葉を探す。',
    aboutDescription: '瑛彌 翔弛（Shoji Teruya）の略歴。沖縄を拠点に、詩・小説・写真・漆芸を手がける。',
    tagline: '像がほどける場所',
    disciplines: '詩・小説・写真・漆芸',
    basedIn: '沖縄',
    coverCaption: '詩・小説・写真・漆芸　沖縄',
    heroAlt: '霧に包まれた木々の稜線。モノクロ写真（Blank Horizon）',
    heroCaption: 'Blank Horizon　『When the Manifold Folds into Boxes』より',
    portraitAlt: '瑛彌 翔弛のポートレート',
    skip: '本文へ移動',
    nav: { label: 'メインメニュー', works: '作品', about: '略歴', contact: '連絡' },
    switchTo: 'English',
    switchShort: 'EN',
    contents: '目次',
    preface: '序',
    about: '略歴',
    recognition: '選出・掲載',
    aboutMore: '略歴へ',
    colophon: '奥付',
    artistLabel: '作家',
    basedInLabel: '拠点',
    contactLabel: '連絡',
    prev: '前へ',
    next: '次へ',
    pager: '章の移動',
    original: '原文',
    enlarge: '拡大して見る',
    close: '閉じる',
    contactLead: '展示・出版・その他のご依頼は、メールにてご連絡ください。',
    cursor: '拡大',
    scrollHint: '← 左へ読み進める',
    thumbs: { label: '頁の見出し', title: '扉', plate: '口絵', preface: '序', colophon: '奥付' },
  },
  en: {
    siteTitle: 'Shoji Teruya | 瑛彌 翔弛 — Poetry, Fiction, Photography, Urushi',
    description:
      'Portfolio of Shoji Teruya — artist working across poetry, fiction, photography, and urushi. Placing words in the slow undoing of contours.',
    aboutDescription:
      'About Shoji Teruya, an artist based in Okinawa, Japan, working across poetry, fiction, photography, and urushi.',
    tagline: 'Where Images Come Undone',
    disciplines: 'Poetry, fiction, photography, urushi',
    basedIn: 'Okinawa, Japan',
    coverCaption: 'poetry, fiction, photography, urushi — Okinawa',
    heroAlt: 'Mist settling over a dark line of trees, black-and-white photograph (Blank Horizon)',
    heroCaption: 'Blank Horizon — from When the Manifold Folds into Boxes',
    portraitAlt: 'Portrait of Shoji Teruya',
    skip: 'Skip to content',
    nav: { label: 'Main', works: 'Works', about: 'About', contact: 'Contact' },
    switchTo: '日本語',
    switchShort: 'JA',
    contents: 'Contents',
    preface: 'Preface',
    about: 'About',
    recognition: 'Recognition',
    aboutMore: 'About the artist',
    colophon: 'Colophon',
    artistLabel: 'Artist',
    basedInLabel: 'Based in',
    contactLabel: 'Contact',
    prev: 'Previous',
    next: 'Next',
    pager: 'Chapters',
    original: 'Original (Japanese)',
    enlarge: 'View larger',
    close: 'Close',
    contactLead: 'For exhibitions, publications, and other inquiries, please get in touch by email.',
    cursor: 'View',
    scrollHint: '← Scroll to read',
    thumbs: { label: 'Sections', title: 'Title', plate: 'Plate', preface: 'Preface', colophon: 'Colophon' },
  },
} as const;
