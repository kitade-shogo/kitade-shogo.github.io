// サイトの文言はすべてここで管理します。
// 会社名・プロダクト名は意図的に出していません（業種・役割で記述）。
// 「TODO」の箇所は実際の内容に置き換えてください。

export const site = {
  name: 'Shogo Kitade',
  handle: 'kitade-shogo',
  title: 'Backend / Infrastructure Engineer',
  tagline: '高スループットな広告配信システムを、速く・落とさず・安く動かす。',
  intro:
    '広告配信プラットフォーム（DSP）のバックエンドとインフラを担当しています。GKE 上で毎秒 2 万リクエストを捌きながら p99 レイテンシ 100ms 未満を維持する配信系を、Go と Terraform で設計・運用しています。大学・大学院では工業化学を専攻し、そこからソフトウェアエンジニアに転身。Ruby on Rails でのバックエンド開発から始まり、TypeScript によるフルスタック開発とクラウドインフラ構築を経て、いまは Go と Kubernetes を軸に非機能要件の深いところへ。並行して、業務委託で Rust 製デスクトップアプリの開発にも携わっています。データベースや分散システムの内部構造を原理から理解し、設計判断に落とすことを大切にしています。',
  location: 'Tokyo, Japan',
  availability: '', // 受付中になったら例: '業務委託での参画を受け付けています'（空なら非表示）

  // 実務経験。新しい順。company には業種を入れる（社名は出さない）
  work: [
    {
      company: 'マーケティングテクノロジー企業 · 広告配信プラットフォーム',
      title: '広告配信プラットフォーム（DSP）のバックエンド / インフラ',
      period: '2025.12 – 現在',
      role: 'Backend / Infrastructure Engineer',
      summary:
        '動画広告 DSP の配信基盤を担当。RTB 入札に応答する Go 製配信サーバー、GCP / GKE を Terraform で管理する IaC、Kubernetes マニフェストの運用を中心に、管理画面・Web 広告 SDK・データ基盤まで横断的に手を入れている。',
      points: [
        'Terraform による GCP / GKE 環境の IaC 整備と運用',
        'Go 製配信サーバーの機能開発・性能改善。20,000 req/s・p99 100ms 未満の要件を維持',
        'Kubernetes マニフェスト管理、Cloud Service Mesh / proxyless gRPC の検証',
        'Valkey / Redis とインプロセスキャッシュを組み合わせたキャッシュ階層の設計',
        '広告マークアップ生成ツールを Python から Go へ再実装',
        'TypeScript 製管理画面、JavaScript / TypeScript 製 Web 広告 SDK（WebGL / three.js）の保守改善',
        'dbt によるデータ基盤、Astro 製コーポレートサイトの構築',
      ],
      tags: ['Go', 'Terraform', 'GKE', 'Kubernetes', 'gRPC', 'Valkey', 'TypeScript', 'dbt'],
    },
    {
      company: '業務委託（副業） · スタートアップ',
      title: 'Windows デスクトップアプリのトラッキング基盤・スクリーンキャプチャ / OCR',
      period: '2026.05 – 現在',
      role: 'Software Engineer（Rust / TypeScript / Python）',
      summary:
        'PC 上の作業コンテキスト（画面・入力・ウィンドウ遷移）を記録して可視化するデスクトップアプリを、本業と並行して業務委託で開発。Rust 製トラッカーと画面キャプチャ / OCR パイプラインの精度改善を中心に、トレイ UI からセキュリティ CI まで担当。',
      points: [
        'Windows UI Automation で取得できるテキストは OCR を回避し、コンテンツ量やロールに応じて切り替えるハイブリッド抽出の判定ロジックを実装',
        '日本語 OCR の精度改善。1 文字単位の認識結果の行マージ、トークン Jaccard による重複排除、フレーム別バウンディングボックスの扱い',
        'キーストローク・クリック・スクロールのイベントトラッカー改善。フォーカス変化でのバースト分割、フォーカス中 UI 要素による補強、ウィンドウタイトル / URL の取得タイミング修正',
        'トレイのステータス表示と録画状態アイコン、日本語ローカライズ、一時停止リマインダー通知',
        '除外ルールのバージョン通知による即時反映、デフォルトルールの保護',
        'Snyk（Rust SBOM / Node）と gitleaks による CI のセキュリティゲート整備、依存パッケージの追従',
      ],
      tags: ['Rust', 'Tauri', 'TypeScript', 'Next.js', 'Bun', 'Python', 'Windows UIA', 'OCR'],
    },
    {
      company: 'マーケティングテクノロジー企業 · 開発本部',
      title: '広告クリエイティブの法令遵守チェック SaaS の設計・開発・運用',
      period: '2025.03 – 2025.11',
      role: 'Full-stack Engineer（Backend / Frontend / Infra）',
      summary:
        '薬機法・景品表示法・特定商取引法に準拠した審査ワークフロー、クリエイティブ管理、承認フローを提供するマルチテナント SaaS を、PdM 1 名・エンジニア 3 名の少人数チームで設計から運用まで担当。',
      points: [
        'Clerk を用いたマルチテナント認証基盤の設計・構築。Satellite Domain による複数ドメイン間の認証連携と role ベースの権限管理を実装',
        'PostgreSQL のインデックス戦略の策定・実装。Cloud SQL のコネクションプール最適化で CPU 使用率を改善',
        'Google Cloud（Cloud Run / Cloud SQL / Cloud Storage / Vision API）による本番・開発環境の構築と CI/CD 整備',
        '承認ワークフロー管理機能の設計・実装、リリースフローの整備',
        'AI 向けドキュメント整備・AI レビュー導入など、開発への AI 活用環境の整備',
      ],
      tags: ['TypeScript', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'Next.js (App Router)', 'Cloud Run', 'Clerk', 'Terraform', 'OPA'],
    },
    {
      company: '商業不動産向け Vertical SaaS 企業 · Enterprise 事業部',
      title: '商業施設向け Vertical SaaS のバックエンド / フロントエンド開発',
      period: '2023.11 – 2025.02',
      role: 'Server-side Engineer',
      summary:
        'テナント募集・交渉・契約・請求・入金管理までを一気通貫で扱う商業施設向け SaaS の API 開発・保守運用。詳細設計から実装、テスト、リリース、障害対応までを担当。チームは PdM 2 名、エンジニア 9 名。',
      points: [
        'ユーザーストーリー単位でフロントエンド・バックエンドを区別せず実装。PdM との仕様議論で手戻りを削減',
        'レガシーコードの段階的リファクタリング。API 互換性を維持したまま旧アーキテクチャから新アーキテクチャへ移行',
        '新規導入企業向けインフラの構築。Terraform による AWS プロビジョニング、リリースブランチ運用の CI/CD、Vercel / Auth0 / SendGrid / Sentry / Redash の連携設定',
        'PR に API パラメータ・動作確認項目・懸念点を明記し、レビュー効率を改善',
      ],
      tags: ['Ruby on Rails', 'MySQL', 'TypeScript', 'Next.js', 'React', 'AWS', 'Terraform', 'Auth0'],
    },
  ],

  // 仕事の進め方。About の下に表示
  approach: [
    {
      title: '不確実性の中で前に進める',
      body: '仕様が曖昧なら自分から確認しに行き、PdM やステークホルダーと議論して具体化する。まず小さく作って検証し、早めに軌道修正する。',
    },
    {
      title: '領域で線を引かない',
      body: 'フロントエンド・バックエンド・インフラを横断し、プロダクトに必要なことに取り組む。Hono、Terraform、GCP など未経験技術の短期キャッチアップを繰り返してきた。',
    },
    {
      title: 'チームの生産性に投資する',
      body: 'レビュワーに配慮した PR、設計判断のドキュメント化、採用面接・インターン育成・技術ブログ執筆など、個人の成果の外側にも手を入れる。',
    },
  ],

  // 学歴。新しい順。status は空文字なら非表示
  education: [
    {
      school: '京都大学大学院 工学研究科',
      detail: '物質エネルギー科学専攻',
      status: '', // 意図的に空（修了/中退を表示しない）
      period: '2021 – 2022', // TODO: 在籍期間を確認
    },
    {
      school: '京都大学 工学部',
      detail: '工業化学科',
      status: '卒業',
      period: '2017 – 2021',
    },
    {
      school: '石川県立金沢泉丘高等学校',
      detail: '',
      status: '卒業',
      period: '2013 – 2016',
    },
  ],

  // 論文・発表
  publications: [
    {
      title:
        'Structural Transformation in LnHS (Ln = La, Nd, Gd, and Er) with Coordination Change between an S-Centered Octahedron and a Trigonal Prism',
      authors: 'H. Ubukata, D. Kato, S. Kitade, T. Broux, C. Tassel, D. Schnieders, R. Dronskowski, H. Kageyama',
      venue: 'Inorganic Chemistry, 2023, 62(17), 6696–6703',
      url: 'https://doi.org/10.1021/acs.inorgchem.3c00238',
      note: '共著（第 3 著者）。ランタニド水素化物硫化物の合成と構造転移に関する研究',
    },
  ],

  // 個人プロジェクト・学習
  projects: [
    {
      title: 'codecrafters-claude-code-go',
      url: 'https://github.com/kitade-shogo/codecrafters-claude-code-go',
      desc: 'CodeCrafters「Build your own Claude Code」を Go で実装。エージェントループ、OpenAI 互換のツール呼び出し、複数ツールの統合。',
      tags: ['Go'],
    },
    {
      title: 'type-system-mechanism',
      url: 'https://github.com/kitade-shogo/type-system-mechanism',
      desc: 'TypeScript の型システムの仕組みを手を動かして確かめる学習リポジトリ。',
      tags: ['TypeScript'],
    },
    {
      title: 'ArtiClear',
      url: 'https://github.com/kitade-shogo/ArtiClear-front',
      desc: 'エンジニアになる前に個人開発したブックマーク管理アプリ。Rails API + JavaScript フロント + 現在のタブの OGP を取得する Chrome 拡張。',
      tags: ['Ruby on Rails', 'JavaScript'],
    },
  ],

  skills: [
    {
      group: 'Languages & Frameworks',
      items: ['Go', 'TypeScript / Next.js / Hono', 'Ruby / Ruby on Rails', 'React', 'Rust (Tauri / Windows UIA)', 'Python'],
    },
    {
      group: 'Infrastructure',
      items: ['Terraform', 'GKE / Kubernetes', 'Google Cloud (GKE, Cloud Run, Cloud SQL)', 'AWS', 'Cloud Service Mesh / proxyless gRPC', 'Docker', 'GitHub Actions'],
    },
    {
      group: 'Data',
      items: ['PostgreSQL (MVCC, index design, VACUUM)', 'MySQL', 'Valkey / Redis', 'BigQuery', 'dbt', 'Drizzle ORM'],
    },
    {
      group: 'Design & Auth',
      items: ['分散システム設計', 'DDD / Saga / Outbox', '正規化理論', 'キャッシュ階層設計', 'マルチテナント認証 (Clerk / Auth0)'],
    },
  ],

  writing: [
    // 代表的な記事があれば。なければ空配列のままでセクションごと非表示になります
    // { title: '記事タイトル', url: 'https://zenn.dev/ki2nik/articles/...', date: '2026-07' },
  ] as { title: string; url: string; date: string }[],

  // Contact の見出し文。受付状況に合わせて書き換え
  contactMessage: '設計や運用の話はいつでも歓迎です。メールか各 SNS からどうぞ。',

  links: {
    github: 'https://github.com/kitade-shogo',
    email: 'TODO@example.com', // 公開用メールアドレス
    zenn: 'https://zenn.dev/ki2nik',
    qiita: 'https://qiita.com/kobenikawaii',
    x: 'https://x.com/kobenisikakatan',
    linkedin: '', // 空なら非表示
  },
};
