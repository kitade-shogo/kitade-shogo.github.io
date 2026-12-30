import { site as ja } from '../data/site';
import { siteEn } from '../data/site.en';

export type Lang = 'en' | 'ja';

export const sites = { en: siteEn, ja };
export const paths: Record<Lang, string> = { en: '/', ja: '/ja/' };

// 画面の部品の文言（本文は data/ 側）
const en = {
  nav: 'On this page',
  switchTo: { lang: 'ja' as Lang, label: '日本語' },
  hero: 'Introduction',
  favorite: 'Favorite',
  booksNote: 'Some books are listed under their Japanese titles.',
};

export const ui: Record<Lang, typeof en> = {
  en,
  ja: {
    nav: 'ページ内',
    switchTo: { lang: 'en', label: 'English' },
    hero: 'イントロダクション',
    favorite: 'お気に入り',
    booksNote: '',
  },
};
