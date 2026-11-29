// 構造化データ（JSON-LD）。Google が人物・作品を正しく認識するためのもの。
import { SITE_NAME, SITE_URL, site, type Lang } from '../data/site';
import type { Work } from '../data/works';
import { localize, otherLang } from './i18n';

const abs = (path: string) => new URL(path, SITE_URL).href;
const PERSON_ID = `${SITE_URL}/#person`;

export function person(lang: Lang, image?: string) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.name[lang],
    alternateName: site.name[otherLang(lang)],
    url: abs(localize(lang, '/')),
    ...(image && { image: abs(image) }),
    jobTitle: lang === 'ja' ? 'アーティスト' : 'Artist',
    description:
      lang === 'ja'
        ? '詩・小説・写真・漆芸を手がけるアーティスト'
        : 'Artist working across poetry, fiction, photography, and urushi',
    homeLocation: { '@type': 'Place', name: lang === 'ja' ? '沖縄' : 'Okinawa, Japan' },
    knowsAbout:
      lang === 'ja' ? ['詩', '小説', '写真', '漆芸'] : ['Poetry', 'Fiction', 'Photography', 'Urushi'],
    sameAs: [site.instagram],
  };
}

export function website(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: lang,
    publisher: { '@id': PERSON_ID },
  };
}

export function profilePage(lang: Lang, image?: string) {
  return {
    '@type': 'ProfilePage',
    url: abs(localize(lang, '/about/')),
    inLanguage: lang,
    mainEntity: person(lang, image),
  };
}

export function artwork(work: Work, lang: Lang, image?: string) {
  const type =
    work.category === 'photo' ? 'Photograph' : work.category === 'urushi' ? 'VisualArtwork' : 'CreativeWork';
  const other = otherLang(lang);
  return {
    '@type': type,
    name: work.title[lang],
    ...(work.title[other] !== work.title[lang] && { alternateName: work.title[other] }),
    url: abs(localize(lang, `/works/${work.slug}/`)),
    inLanguage: lang,
    ...(work.year && { dateCreated: String(work.year) }),
    creator: { '@type': 'Person', '@id': PERSON_ID, name: site.name[lang] },
    ...(image && { image: abs(image) }),
    ...(work.category === 'urushi' && { artform: lang === 'ja' ? '漆芸' : 'Urushi (Japanese lacquer)' }),
    ...(work.poem && { genre: lang === 'ja' ? '詩' : 'Poetry', text: work.poem[lang] }),
  };
}

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
