# kitade-shogo.github.io

Astro 製のポートフォリオサイト。`main` に push すると GitHub Actions が自動でビルドして GitHub Pages に公開します。

## 初回セットアップ

1. GitHub で `kitade-shogo.github.io` という名前の **public** リポジトリを作成
2. このディレクトリで:
   ```bash
   git init && git add -A && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin git@github.com:kitade-shogo/kitade-shogo.github.io.git
   git push -u origin main
   ```
3. リポジトリの Settings → Pages → Build and deployment → Source を **GitHub Actions** に変更
4. 数十秒後 https://kitade-shogo.github.io で公開されます

## ローカル開発

```bash
npm install
npm run dev
```

## 内容の編集

- 英語版が `/`（デフォルト）、日本語版が `/ja/`
- プロフィール・実績・スキル・連絡先: 日本語は `src/data/site.ts`、英語は `src/data/site.en.ts`（両方を更新する）
- ナビやターミナルなど画面部品の文言: `src/i18n/index.ts`
- 見た目: `src/styles/global.css`
