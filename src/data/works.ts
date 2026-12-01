import type { ImageMetadata } from 'astro';
import type { Lang } from './site';

import selfverse from '../assets/works/selfverse.jpg';
import kasane from '../assets/works/kasane.jpg';

type Text<T = string> = Record<Lang, T>;

export type Category = 'photo' | 'urushi' | 'poetry';

export interface WorkImage {
  src: ImageMetadata;
  alt: Text;
  /** 任意：図版キャプション（例：タイトル、技法、寸法） */
  caption?: Text;
}

export interface Work {
  /** URL に使う識別子：/works/<slug>/ */
  slug: string;
  category: Category;
  /** 任意：制作年（分からない場合は省略） */
  year?: number;
  title: Text;
  /** 任意：作品・シリーズについての短い文章 */
  statement?: Text;
  /** 任意：素材・技法・寸法などの項目 */
  details?: Text<{ label: string; value: string }[]>;
  /** 写真・漆芸など：1枚目が一覧のサムネイルになる */
  images?: WorkImage[];
  /** 詩の本文：改行は \n、連の区切りは空行 */
  poem?: Text;
  /** トップの口絵（全面図版）に載せない場合は false */
  featured?: boolean;
  /** 制作中の作品。分類の横に「制作中」と出す */
  status?: 'in-progress';
  /** 黒い頁（漆の地）で見せる。漆芸は自動で黒い頁になる */
  tone?: 'lacquer';
}

export const categories: Record<Category, Text> = {
  photo: { ja: '写真', en: 'Photography' },
  urushi: { ja: '漆芸', en: 'Urushi' },
  poetry: { ja: '詩', en: 'Poetry' },
};

/** 作品を黒い頁で見せるか */
export const isLacquer = (work: Work) => work.category === 'urushi' || work.tone === 'lacquer';

/** 分類（と制作中）の表記：「詩・制作中」「Poetry, in progress」 */
export const categoryLabel = (work: Work, lang: Lang) => {
  const name = categories[work.category][lang];
  if (work.status !== 'in-progress') return name;
  return lang === 'ja' ? `${name}・制作中` : `${name}, in progress`;
};

/**
 * 作品一覧（この並び順でトップに表示され、前後の作品ナビもこの順になる）。
 * 作品を追加するときは、画像を src/assets/works/ に置き、ここに1件追加する。
 */
export const works: Work[] = [
  {
    slug: 'selfverse',
    category: 'photo',
    year: 2026,
    title: { ja: 'Selfverse', en: 'Selfverse' },
    images: [
      {
        src: selfverse,
        alt: {
          ja: 'ガラス越しにぶれて重なり合う顔のモノクロ写真',
          en: 'Black-and-white photograph of a face blurred and layered behind glass',
        },
      },
    ],
  },
  {
    slug: 'kasane',
    category: 'urushi',
    year: 2026,
    title: { ja: 'かさね', en: 'Kasane' },
    images: [
      {
        src: kasane,
        alt: {
          ja: '木の台に並ぶ五つの漆の器',
          en: 'Five urushi bowls arranged on a wooden table',
        },
      },
    ],
  },
  {
    slug: 'yoru-no-fuchi-ni',
    category: 'poetry',
    year: 2026,
    title: { ja: '夜の縁に', en: 'At the Edge of Night' },
    poem: {
      ja: '夜の縁に\n指を置く\n光はまだ\n名前を持たない',
      en: 'At the edge of night\nI rest a finger—\nthe light has not yet\nbeen given a name',
    },
  },
  {
    slug: 'fumikiri',
    category: 'poetry',
    year: 2026,
    title: { ja: '踏切', en: 'One' },
    // 連の区切りは空行（\n\n）。長い詩は、トップでは第一連だけを見せる
    poem: {
      ja: [
        '踏切はひとつしかないのに\n春が何度もひかれていた',
        '欄干のそば\n桜の行進\n踏み込む足の裏へ\nやわらかい土を増やした',
        '夏には\n蝉の殻が鳴いていた\n誰もいない線路際で\n踏み込むたび\n土が足首まで来た',
        'ジャリ\n秋、\n腐った銀杏で\n靴底がわずかに\n遅れる',
        'その一拍ぶんだけ',
        'わたしは一歩ずつ\n切れていく\n線路を渡るたび\n境目が遅れて来て\n人、\n事、\nわたしを裂く',
      ].join('\n\n'),
      // 英訳は下訳（作者の確認待ち）
      en: [
        'There is only one crossing,\nyet spring was run over\nagain and again',
        'By the railing\na procession of cherry blossoms\nlaid more soft earth\nbeneath the soles that stepped in',
        'In summer\nthe cicada shells were singing\nby the empty tracks\neach time I stepped in\nthe earth came up to my ankles',
        'Crunch —\nautumn,\nrotten ginkgo\nholds my shoe\na fraction behind',
        'by just that one beat',
        'step by step\nI come apart\neach time I cross the tracks\nthe border arrives late\nand people,\nthings,\ntear me open',
      ].join('\n\n'),
    },
  },
  {
    slug: 'ohayo',
    category: 'poetry',
    title: { ja: 'おはよう', en: 'Good Morning' },
    // 目次からのみ（トップの口絵には出さない）。制作年は未設定
    featured: false,
    poem: {
      ja: '朝のぬめりが顔を這う\nナメクジの人差し指\n瞼をめぐる\n額の塩に触れ\nジリ\n目頭に溜まる\n半透明の膜が\n朝ぼらけに染まるころ\nスワイプの森が\nしめる',
      // 英訳は下訳（作者の確認待ち）。「しめる」（湿る／閉める／締める）の多義は訳しきれない
      en: 'The slick of morning crawls across my face\na slug’s index finger\ncircling the eyelids\ntouching the salt on my brow\njiri—\npooling at the inner corners of my eyes\na translucent film\ntinged by the first light of dawn\nas the forest of swipes\ncloses in, damp',
    },
  },
  {
    // 制作中。文言はステートメント（src/data/site.ts）の《0》の段落から。
    // 完成形が黒漆に沈金の金文字なので、黒い頁で見せる。制作年は完成時に入れる
    slug: 'zero',
    category: 'poetry',
    status: 'in-progress',
    tone: 'lacquer',
    title: { ja: '0', en: '0' },
    statement: {
      ja: '人間が積み重ねてきた知の秩序を、その積み重ねから生まれた技術に、人間自身の指示によって崩させる。その可能性を、詩の制作過程そのものに組み込んでいる。',
      en: 'Into the making of the poem, I introduce the possibility that humans might undo the order of knowledge they have built up, instructing a technology born of that very accumulation to do so.',
    },
    details: {
      ja: [
        { label: '形式', value: '多言語詩' },
        { label: '言語', value: '日本語の原稿の多言語化を人工知能に委ね、英語の部分は言語を破綻させる方法までも委ねる' },
        { label: '完成の形（予定）', value: '全面を研ぎ出した黒漆の面にレーザーで彫り込み、沈金によって金の文字として現す' },
      ],
      en: [
        { label: 'Form', value: 'Multilingual poem' },
        {
          label: 'Language',
          value: 'Translation of the original Japanese text entrusted to artificial intelligence, along with the means by which the English passages break down',
        },
        {
          label: 'Planned form',
          value: 'Laser-engraved into a black urushi surface sanded across its entire face; the text emerges in gold through chinkin',
        },
      ],
    },
  },
];

/** 長い詩（連が複数あるもの）の第一連。トップの図版や口絵ではこれだけを見せる */
export const poemExcerpt = (text: string) => text.split('\n\n')[0];
export const isLongPoem = (text: string) => text.includes('\n\n');
