export type Lang = 'ja' | 'en';
export const langs: Lang[] = ['ja', 'en'];

export const SITE_URL = 'https://shoji-null.art';
export const SITE_NAME = '瑛彌 翔弛 | Shoji Teruya';

export const site = {
  email: 'armo11at07st@gmail.com',
  instagram: 'https://www.instagram.com/shojit00/',
  name: { ja: '瑛彌 翔弛', en: 'Shoji Teruya' },
} as const;

/**
 * 序（トップ）：漂為流転の冒頭の二行。改行は \n
 */
export const preface: Record<Lang, string> = {
  ja: '悟りへと至る鯉の滝登りを、私は否定しない。\nただ、滝壺から溢れ落ちたものにも、生は続いていく。',
  en: 'I do not reject the path to enlightenment, imagined as a carp ascending a waterfall.\nYet life goes on for those swept out of the pool below.',
};

/**
 * ステートメント（作家の頁）。一要素が一段落。
 * *…* は作品名（斜体）。英文中の「漂為流転」は自動で和文として組む。
 */
export const statement: Record<Lang, string[]> = {
  ja: [
    '沖縄で十数年にわたり、漆に携わってきた。漆を塗り重ねると、下の層は見えなくなる。しかし、その層はなお表面を支えている。漆に触れた皮膚には、作業を終えたあとになって反応が現れることがある。私が物質に働きかけるとき、物質もまた私に働きかけている。',
    '写真では、反射や透過によって、異なる空間が一つの像に重なる。顔を覆うものは、かえってその人がそこにいることを際立たせる。詩では、一つの言葉に異なる像が宿る。同じ花も、見る者の文化や記憶によって、異なる意味を帯びる。',
    '何かを捉えることで、見えてくるものがある。同時に、見えなくなるものもある。私は制作を通して、その存在と不在の狭間を探究している。',
    '制作中の多言語詩《0》では、自ら日本語で書いた原稿の多言語化を人工知能に委ね、英語の部分については、言語を破綻させる方法までも委ねている。人間が積み重ねてきた知の秩序を、その積み重ねから生まれた技術に、人間自身の指示によって崩させる。その可能性を、詩の制作過程そのものに組み込んでいる。完成した詩は、全面を研ぎ出した黒漆の面にレーザーで彫り込み、沈金によって金の文字として現す予定である。',
    '人工知能は、技術であることさえ意識されないほど、私たちの暮らしに溶け込みつつある。そうして自然化した世界で、人間が自らに固有だと考えてきた能力が人間だけのものではなくなったとき、私たちは何を信じ、何に価値を見出し、どのように生きるのだろうか。',
    '私は、世界の見方を見出すために創作する。そしてその創作によって、それまでの私自身の見方もまた問い直されていく。',
    '作品に出会う前と後で、同じ景色が異なって見えることがある。私は、そのような作品を創りたい。',
    'そこで見出される見方は、私のものと同じである必要はない。',
  ],
  en: [
    'I have worked with urushi, Japanese lacquer, in Okinawa for more than a decade. As layers of urushi accumulate, those beneath disappear from sight, yet they continue to support the surface. Skin exposed to urushi sometimes reacts only after the work is done. As I act upon matter, matter in turn acts upon me.',
    'In my photographs, reflection and transparency bring different spaces together within a single image. What obscures a face can make the presence of the person behind it all the more apparent. In poetry, different images inhabit a single word. The same flower can take on different meanings through the culture and memory of those who see it.',
    'In the act of apprehending something, certain things come into view while others disappear from sight. Through making, I explore the interval between presence and absence.',
    'In my ongoing multilingual poem *0*, I entrust the translation of my original Japanese text to artificial intelligence. I also delegate to it the means by which the English passages are to break down. Into the making of the poem, I introduce the possibility that humans might undo the order of knowledge they have built up, instructing a technology born of that very accumulation to do so. Once completed, the poem will be laser-engraved into a black urushi surface prepared by sanding its entire face. The text will emerge in gold through chinkin, a technique in which gold is worked into incised lines.',
    'Artificial intelligence is becoming so familiar in our daily lives that we scarcely notice it as a technology. In a world where its presence has become unremarkable, if the capacities we have regarded as uniquely human are no longer ours alone, what will we believe in, where will we find value, and how will we live?',
    'I make art to discover my own way of seeing the world. Yet in making it, the very way I have seen the world is called into question.',
    'The same landscape can look different after an encounter with a work of art. I seek to create works that make such a shift possible.',
    'The way of seeing that emerges need not be mine.',
  ],
};

/** フィロソフィー「漂為流転」（作家の頁）。一要素が一連、連の中の改行は \n */
export const philosophy: Record<Lang, string[]> = {
  ja: [
    '悟りへと至る鯉の滝登りを、私は否定しない。\nただ、滝壺から溢れ落ちたものにも、生は続いていく。',
    'そこから見える景色を、どう見るのか。その見方を自ら見出しながら生きることを、私は「漂為流転」と呼んでいる。何かに至ることだけに、生きる価値があるとは考えていない。',
    '生きるなかで、立つ場所は変わり、見える景色も変わる。かつて自ら見出した見方さえ、やがて手放すことになるかもしれない。',
    '私は作家として世界に出たい。そしていつか、作家であることも手放したい。家族と世界を巡りながら、創作し、生きていきたい。',
    '漂為流転を生き、その生き方と作品と技を、後世の人が自分の立つ場所から景色の見方を見出すための手がかりとして、残し、手渡す。',
    'それが私の生きる目的である。',
  ],
  en: [
    'I do not reject the path to enlightenment, imagined as a carp ascending a waterfall.\nYet life goes on for those swept out of the pool below.',
    'How does one see the landscape from there? I call the act of living while discovering one’s own way of seeing 漂為流転. I do not believe that the value of living lies solely in reaching a destination.',
    'As we live, the ground on which we stand changes, and so does the landscape before us. We may eventually have to relinquish even the ways of seeing we once discovered.',
    'I wish to enter the world as an artist. And someday, I wish to relinquish being one. I wish to travel the world with my family, creating and living along the way.',
    'To live 漂為流転, and to preserve and pass on that way of living, the works that emerge from it, and the skills I cultivate, so that those who come after me may discover their own ways of seeing the landscape from wherever they stand.',
    'That is the purpose of my life.',
  ],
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
      '詩・小説・写真・漆芸を手がけるアーティスト、瑛彌翔弛のポートフォリオ。制作を通して、存在と不在の狭間を探究している。',
    aboutDescription:
      '瑛彌 翔弛（Shoji Teruya）のステートメント、フィロソフィー「漂為流転」、選出・掲載歴。沖縄を拠点に、詩・小説・写真・漆芸を手がける。',
    tagline: '像がほどける場所',
    disciplines: '詩・小説・写真・漆芸',
    basedIn: '沖縄',
    coverCaption: '詩・小説・写真・漆芸　沖縄',
    heroAlt: '霧に包まれた木々の稜線。モノクロ写真（Blank Horizon）',
    heroCaption: 'Blank Horizon　『When the Manifold Folds into Boxes』より',
    portraitAlt: '瑛彌 翔弛のポートレート',
    skip: '本文へ移動',
    nav: { label: 'メインメニュー', works: '作品', about: '作家', contact: '連絡' },
    switchTo: 'English',
    switchShort: 'EN',
    contents: '目次',
    preface: '序',
    about: '作家',
    recognition: '選出・掲載',
    aboutMore: 'ステートメントと漂為流転へ',
    statement: 'ステートメント',
    philosophy: 'フィロソフィー',
    philosophyTitle: '漂為流転',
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
      'Portfolio of Shoji Teruya — artist working across poetry, fiction, photography, and urushi, exploring the interval between presence and absence.',
    aboutDescription:
      'Statement, philosophy (漂為流転), and recognition of Shoji Teruya, an artist based in Okinawa, Japan, working across poetry, fiction, photography, and urushi.',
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
    aboutMore: 'Statement and philosophy',
    statement: 'Statement',
    philosophy: 'Philosophy',
    philosophyTitle: '漂為流転',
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
