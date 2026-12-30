import { site as ja } from '../data/site';
import { siteEn } from '../data/site.en';

export type Lang = 'en' | 'ja';

export const sites = { en: siteEn, ja };
export const paths: Record<Lang, string> = { en: '/', ja: '/ja/' };

// 画面の部品の文言（本文は data/ 側）
const en = {
  nav: 'On this page',
  openTerminal: 'Open terminal (` key)',
  switchTo: { lang: 'ja' as Lang, label: '日本語' },
  hero: 'Introduction',
  favorite: 'Favorite',
  booksNote: 'Some books are listed under their Japanese titles.',
  term: {
    dialog: 'Interactive terminal',
    close: 'Close terminal',
    input: 'Command input',
    chips: 'Common commands',
    help: {
      whoami: 'about me',
      ls: 'list files (work/ projects/)',
      cat: 'show a file (e.g. cat work/01-go.md)',
      tree: 'show all files as a tree',
      open: 'open an external link',
      exit: 'close the terminal (or press Esc)',
      clear: 'clear the screen',
      keys: 'Tab to complete · ↑↓ for history',
    },
    yadon: 'It wandered off, still slurping its ramen…',
  },
};

export const ui: Record<Lang, typeof en> = {
  en,
  ja: {
    nav: 'ページ内',
    openTerminal: 'ターミナルを開く（` キー）',
    switchTo: { lang: 'en', label: 'English' },
    hero: 'イントロダクション',
    favorite: 'お気に入り',
    booksNote: '',
    term: {
      dialog: 'インタラクティブなターミナル',
      close: 'ターミナルを閉じる',
      input: 'コマンド入力',
      chips: 'よく使うコマンド',
      help: {
        whoami: '自己紹介',
        ls: 'ファイル一覧（work/ projects/）',
        cat: 'ファイルを表示（例: cat work/01-go.md）',
        tree: '全ファイルをツリー表示',
        open: '外部リンクを開く',
        exit: 'ターミナルを閉じる（Esc でも可）',
        clear: '画面をクリア',
        keys: 'Tab で補完 · ↑↓ で履歴',
      },
      yadon: 'ヤドンはラーメンをすすりながら去っていった…',
    },
  },
};
