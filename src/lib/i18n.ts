import type { Lang } from '../data/site';

export const otherLang = (lang: Lang): Lang => (lang === 'ja' ? 'en' : 'ja');

/**
 * 言語に依存しないパス（'/', '/about/', '/works/kasane/'）を各言語の URL に変換する。
 * 日本語はルート、英語は /en/ 以下。
 */
export const localize = (lang: Lang, path = '/'): string => (lang === 'ja' ? path : `/en${path}`);

const KANJI = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

/** 2026 → 二〇二六（縦組みでの年の表記） */
export const kanjiDigits = (n: number): string =>
  String(n)
    .split('')
    .map((d) => KANJI[Number(d)])
    .join('');

/** 1 → 一、12 → 十二（章の番号） */
export function kanjiNumber(n: number): string {
  if (n < 10) return KANJI[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${tens > 1 ? KANJI[tens] : ''}十${ones ? KANJI[ones] : ''}`;
}

/** 1 → I、4 → IV（欧文の章番号。漢数字と量感を揃えるため大文字） */
export function roman(n: number): string {
  const table: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let out = '';
  for (const [value, numeral] of table) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}

/** 章番号：日本語は漢数字、英語はローマ数字 */
export const chapterNo = (n: number, lang: Lang): string => (lang === 'ja' ? kanjiNumber(n) : roman(n));
