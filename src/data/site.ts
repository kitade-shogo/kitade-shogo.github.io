// サイトの文言はすべてここで管理します。
// 会社名・プロダクト名は意図的に出していません（業種・役割で記述）。
// 「TODO」の箇所は実際の内容に置き換えてください。

export const site = {
  name: 'Shogo Kitade',
  handle: 'kitade-shogo',
  title: 'Backend / Infrastructure Engineer',
  tagline: '高スループットな広告配信システムを、速く・落とさず・安く動かす。',
  intro:
    '広告配信プラットフォーム（DSP）のバックエンドとインフラを担当しています。GKE 上で毎秒 2 万リクエストを捌きながら p99 レイテンシ 100ms 未満を維持する配信系を、Go と Terraform で設計・運用しています。大学・大学院では工業化学を専攻し、そこからソフトウェアエンジニアに転身。Ruby on Rails でのバックエンド開発から始まり、TypeScript によるフルスタック開発とクラウドインフラ構築を経て、いまは Go と Kubernetes を軸に非機能要件の深いところへ。2026 年には本業と並行して、業務委託で Rust 製デスクトップアプリの開発にも携わりました。データベースや分散システムの内部構造を原理から理解し、設計判断に落とすことを大切にしています。',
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
        '動画広告 DSP の配信基盤を担当。RTB 入札に応答する Go 製配信サーバーと周辺マイクロサービス、GCP / GKE を Terraform で管理する IaC、Kubernetes / Argo の運用を中心に、SLO 設計・セキュリティ強化・新規計測サービスの立ち上げから、管理画面・Web 広告 SDK・データ基盤まで横断的に手を入れている。',
      points: [
        'Go 製配信サーバーの機能開発・性能改善。20,000 req/s・p99 100ms 未満の要件を維持',
        '入札の可用性・レイテンシの月次 SLO を定義し、burn-rate アラートと LB ベースの SSP 別ダッシュボードを整備',
        'Redis / Valkey や ML 推論サーバーの障害時も入札を止めない縮退設計と、アプリ側から見たコマンド失敗率のメトリクス化・アラート',
        'Web 広告のビュースルー計測サービス、クリックリターゲティングサービスを設計ドキュメントから実装・インフラ・段階リリースまで担当（Go / Valkey / Pub/Sub / BigQuery / dbt）',
        'Istio から Cloud Service Mesh への移行、Cloud SQL の PostgreSQL 9.6 / 11 → 17 メジャーアップグレード（リハーサル・ロールバック用クローンを用意して実施）',
        'Argo CD / Argo Workflows への IAP・Google OIDC SSO 導入、ファイアウォールの Terraform 管理化と SSH の IAP 限定化などのセキュリティ強化',
        'VPA によるリソース適正化と、週次の推奨値レポートから AI エージェントに PR 作成を委譲する自動化。PodDisruptionBudget・ノードプール再編・年末トラフィックのキャパシティ計画',
        'Valkey / Redis とインプロセスキャッシュを組み合わせたキャッシュ階層の設計',
        'MMP 計測の疎通を管理画面から検証できるトラッキングテスト環境、入札 QA 用の決定的シードデータ、golangci-lint の CI 導入',
        '広告マークアップ生成ツールを Python から Go へ再実装',
        'TypeScript 製管理画面、JavaScript / TypeScript 製 Web 広告 SDK（WebGL / three.js）の保守改善、dbt によるデータ基盤、Astro 製コーポレートサイトの構築',
      ],
      tags: ['Go', 'Terraform', 'GKE', 'Kubernetes', 'Argo', 'Cloud Monitoring', 'Valkey', 'Pub/Sub', 'BigQuery', 'TypeScript', 'dbt'],
    },
    {
      company: '業務委託（副業） · スタートアップ',
      title: 'デスクトップアプリケーションの開発',
      period: '2026.05 – 2026.12',
      role: 'Software Engineer',
      summary:
        'PC 上の作業を記録・可視化するデスクトップアプリを、本業と並行して業務委託で開発。Rust 製のデータ収集コンポーネントと画面解析まわりを中心に、UI からセキュリティ CI まで幅広く担当。',
      points: [
        '画面やウィンドウから情報を取得する処理の精度・安定性の改善',
        'ユーザー操作イベントを収集するロジックの設計・改善',
        'デスクトップ UI の機能追加とローカライズ',
        'CI でのセキュリティスキャンと依存関係の運用整備',
      ],
      tags: ['Rust', 'Tauri', 'TypeScript', 'Python'],
    },
    {
      company: 'マーケティングテクノロジー企業 · 開発本部',
      title: '広告クリエイティブの法令遵守チェック SaaS の設計・開発・運用',
      period: '2025.03 – 2025.11',
      role: 'Full-stack Engineer',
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
      role: 'Backend Engineer',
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
      school: 'RUNTEQ',
      detail: 'プログラミングスクール',
      status: '',
      period: '2022 – 2023',
    },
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
      title: 'isucon-2026',
      url: 'https://isucon.net/',
      desc: 'ISUCON 2026 にチームで参加。PostgreSQL のインデックス追加とロック範囲の縮小、画像のローカルディスクキャッシュと署名のメモ化、SSE 通知のポーリング集約、カーネル・nginx チューニングなどを担当。事前に Claude Code 用の競技手順 skills と、計測・デプロイを自動化するサーバースクリプト一式を自作して臨んだ。',
      tags: ['Go', 'PostgreSQL', 'nginx', 'Claude Code'],
    },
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
      group: 'Languages',
      items: ['Go', 'TypeScript', 'Ruby', 'Rust', 'Python'],
    },
    {
      group: 'Frameworks & Libraries',
      items: ['Next.js', 'React', 'Hono', 'Ruby on Rails', 'Tauri', 'gRPC', 'Drizzle ORM'],
    },
    {
      group: 'Infrastructure',
      items: ['Google Cloud', 'AWS', 'Kubernetes', 'Terraform', 'Argo CD / Argo Workflows', 'Docker', 'GitHub Actions'],
    },
    {
      group: 'Data',
      items: ['PostgreSQL', 'MySQL', 'Valkey / Redis', 'BigQuery', 'dbt'],
    },
    {
      group: 'Design',
      items: ['分散システム設計', 'SLO / オブザーバビリティ', 'ドメイン駆動設計', 'パフォーマンスチューニング'],
    },
  ],

  // 特に影響を受けた本。Bookshelf の一番上に表示
  favorites: [
    {
      title: 'SRE サイトリライアビリティエンジニアリング',
      note: '信頼性は 100% を目指すものではなく、エラーバジェットで管理するもの。入札系の SLO と burn-rate アラートを設計するときの拠り所になった。',
    },
    {
      title: 'CODE コードから見たコンピュータのからくり 第 2 版',
      note: '電信やリレーから論理回路、CPU へと積み上げていく構成で、コンピュータを「下から」理解する面白さを知った一冊。',
    },
    {
      title: 'ザ・ゴール',
      note: 'ボトルネック以外をいくら最適化しても全体は速くならない。性能改善でもチームの仕事の流れでも、まず制約を探すようになった。',
    },
    {
      title: 'プログラマーのための CPU 入門',
      note: 'パイプラインやキャッシュの振る舞いを知ると、ホットパスのコードの見え方が変わる。p99 を削る仕事の土台。',
    },
    {
      title: 'ソフトウェアアーキテクチャの基礎',
      note: 'アーキテクチャに正解はなく、トレードオフがあるだけ。設計ドキュメントで代替案を比べて書く習慣につながった。',
    },
  ],

  // 読んだ本（技術書・ビジネス書）。カテゴリごとに並べる
  books: [
    {
      group: '設計・アーキテクチャ',
      items: [
        'ドメイン駆動設計をはじめよう',
        '現場で役立つシステム設計の原則',
        'つくりながら学ぶ！ドメイン駆動設計 実践入門',
        'ドメイン駆動設計入門',
        'ドメイン駆動設計 モデリング／実装ガイド',
        'ドメイン駆動設計 サンプルコード＆FAQ',
        'ソフトウェアアーキテクチャの基礎',
        'アーキテクトの教科書',
        'クラウドアプリケーション 10 の設計原則',
        'システム設計の面接試験',
        'オブジェクト指向でなぜつくるのか 第 3 版',
        '良いコード／悪いコードで学ぶ設計入門',
        'リーダブルコード',
        'Tidy First?',
        'UNIX という考え方',
        'Google のソフトウェアエンジニアリング',
        '知識ゼロから学ぶソフトウェアテスト 改訂版',
      ],
    },
    {
      group: 'SRE・インフラ',
      items: [
        'SRE サイトリライアビリティエンジニアリング',
        '入門 OpenTelemetry',
        '実務で役立つ ログの教科書',
        'イラストでわかる Docker と Kubernetes 改訂新版',
        'AWS と Ruby ではじめるサーバーレス入門',
        '試して理解 Linux のしくみ 増補改訂版',
      ],
    },
    {
      group: 'コンピュータ・ネットワーク',
      items: [
        'マスタリング TCP/IP 入門編 第 6 版',
        'ネットワークはなぜつながるのか 第 2 版',
        '3 分間ネットワーク基礎講座 改訂新版',
        '3 分間 DNS 基礎講座',
        'プログラマーのための CPU 入門',
        'CODE コードから見たコンピュータのからくり 第 2 版',
        '教養としてのコンピューターサイエンス講義',
        'アンダースタンディング コンピュテーション',
        '型システムのしくみ',
        '今さら聞けない 暗号技術＆認証・認可',
      ],
    },
    {
      group: 'データベース',
      items: [
        '理論から学ぶ データベース実践入門',
        'データベースはなぜつくるのか',
        '初めての SQL 第 3 版',
        'マンガでわかるデータベース',
      ],
    },
    {
      group: 'Ruby / Rails',
      items: [
        'プロを目指す人のための Ruby 入門 改訂 2 版',
        'メタプログラミング Ruby 第 2 版',
        'ゼロからわかる Ruby 超入門',
        'Ruby コードレシピ集',
        'パーフェクト Ruby on Rails 増補改訂版',
        '現場で使える Ruby on Rails 5 速習実践ガイド',
        'コードレビューで学ぶ Ruby on Rails 第二版',
      ],
    },
    {
      group: 'TypeScript / Web フロントエンド',
      items: [
        'プロを目指す人のための TypeScript 入門',
        'TypeScript と React/Next.js でつくる実践 Web アプリケーション開発',
        'JavaScript/TypeScript 実力強化書',
        '改訂新版 JavaScript 本格入門',
        'スラスラわかる JavaScript 新版',
        'モダン JavaScript の基本から始める React 実践の教科書',
        'React ハンズオンラーニング 第 2 版',
        'フロントエンドの知識地図',
        'プロになるための Web 技術入門',
        'イラスト図解式 この一冊で全部わかる Web 技術の基本',
        'htmx で学ぶ Web 技術',
        'Firebase で学ぶ ソーシャルログイン入門',
        'これからはじめる Figma Web・UI デザイン入門',
        'ノンデザイナーズ・デザインブック 第 4 版',
      ],
    },
    {
      group: 'AI・データ',
      items: [
        'LLM のプロンプトエンジニアリング',
        'コード × AI ソフトウェア開発者のための生成 AI 実践入門',
        'やさしい MCP 入門',
        '生成 AI「戦力化」の教科書',
        '基礎から学ぶ統計学',
      ],
    },
    {
      group: 'プロダクト・チーム・キャリア',
      items: [
        'プロダクトマネージャーのしごと 第 2 版',
        'ユーザーストーリーマッピング',
        'ユニコーン企業のひみつ',
        'スーパーエンジニアへの道',
        'NO を伝える技術',
        '技術広報の教科書',
        '「エンジニア × スタートアップ」こそ、最高のキャリアである',
      ],
    },
    {
      group: '広告・マーケティング',
      items: [
        'DSP/RTB オーディエンスターゲティング入門',
        'ネット広告ハンドブック 改訂 2 版',
        '手にとるようにわかる デジタルマーケティング入門',
        '確率思考の戦略論',
        '最新 SC 業界の動向とカラクリがよ〜くわかる本',
      ],
    },
    {
      group: '思考法・ビジネス',
      items: [
        'イシューからはじめよ',
        '解像度を上げる',
        '新版 考える技術・書く技術',
        '知的複眼思考法',
        '思考の整理学',
        'エッセンシャル思考',
        'ザ・ゴール',
        '世界はシステムで動く',
        'ZERO to ONE',
      ],
    },
  ],

  writing: [
    // 代表的な記事があれば。なければ空配列のままでセクションごと非表示になります
    // { title: '記事タイトル', url: 'https://zenn.dev/ki2nik/articles/...', date: '2026-07' },
  ] as { title: string; url: string; date: string }[],

  links: {
    github: 'https://github.com/kitade-shogo',
    zenn: 'https://zenn.dev/ki2niku',
    qiita: 'https://qiita.com/kobenikawaii',
    x: 'https://x.com/kobenisikakatan',
    linkedin: '', // 空なら非表示
  },
};
