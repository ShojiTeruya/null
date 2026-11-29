import type { ImageMetadata } from 'astro';
import type { Lang } from './site';

import selfverse from '../assets/works/selfverse.jpg';
import kasane from '../assets/works/kasane.jpg';

type Text<T = string> = Record<Lang, T>;

export type Category = 'photo' | 'urushi' | 'poetry' | 'fiction';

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
  year: number;
  title: Text;
  /** 任意：作品・シリーズについての短い文章 */
  statement?: Text;
  /** 任意：素材・技法・寸法などの項目 */
  details?: Text<{ label: string; value: string }[]>;
  /** 写真・漆芸など：1枚目が一覧のサムネイルになる */
  images?: WorkImage[];
  /** 詩・小説の抜粋：改行は \n */
  poem?: Text;
  /** トップの口絵（全面図版）に載せない場合は false */
  featured?: boolean;
}

export const categories: Record<Category, Text> = {
  photo: { ja: '写真', en: 'Photography' },
  urushi: { ja: '漆芸', en: 'Urushi' },
  poetry: { ja: '詩', en: 'Poetry' },
  fiction: { ja: '小説', en: 'Fiction' },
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
    poem: {
      ja: '私の手\n踏切ひとつ\nあなたの手',
      en: 'My hand\none crossing\nyour hand',
    },
  },
];
