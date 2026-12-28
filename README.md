# GitHub × AI 勉強会

自治体職員を中心とした、プログラミングやシステム開発の初心者向けの勉強会資料です。

GitHubと生成AIを活用し、身近な業務課題を解決するアプリの開発から、品質管理、共同開発までを段階的に学びます。プログラミングやGitHubの利用経験がない方でも、AIと相談しながら自分でアプリを作り、改善できるようになることを目指しています。

## 教材を見る

**[GitHub × AI 勉強会 教材ポータル](https://lgug-jp.github.io/github-ai-workshop/)**

スライドはブラウザで開けます。勉強会に参加していない方も、目的に合わせて選んでください。

- **まずAIで試作してみたい** → 下の単独研修へ。GitHubの操作は不要です。
- **開発の流れを知りたい** → 第1回から。AIへの頼み方を練習したい方は第2回へ。
- **自分の環境で実習したい** → 第3回へ。自分用のカスタム指示、プロジェクトのルール、繰り返す作業の手順を整理したい方は第4回へ。
- **作ったものを職場で使う前に** → 第5回で変更の安全性と受け入れの可否を確かめ、第6回で管理・引き継ぎ・廃止の相談先を整理します。

実習には架空のデータを使い、所属組織で許可されたAI・端末・実行環境を利用してください。試作の許可と、公開や業務利用の承認は別です。

### 職場研修・イベント向け（単独開催）

**[「あったらいいな」を自分でつくる — 自治体職員のためのAIアプリ開発体験](https://lgug-jp.github.io/github-ai-workshop/workshops/ai-app-intro/)**（たたき台）

プログラミング・GitHubの事前知識を必要としない、90〜120分の体験ワークショップです。身近な業務課題を考え、AIと対話して小さな試作品を作り、成果を共有します。単独開催でき、第1回の受講前提ではありません。

[開催方法・講師用資料](docs/workshops/ai-app-intro/README.md) ｜ [実習プロンプト](docs/workshops/ai-app-intro/prompts.md) ｜ [ワークシート](https://lgug-jp.github.io/github-ai-workshop/workshops/ai-app-intro/worksheet.html)

**[【自治体実践編】安全に始めるAI駆動開発と内製アプリのマネジメント](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/)**（90分・単独開催）

職員・管理職・情報政策担当者が一緒に参加できる特別回です（GitHub操作・本編受講不要）。Excelの集計表やRPAなど、身近な自作ツールから始めます。架空の給付額を検算し、[LG-Security-Lab #118](https://github.com/LGUG-jp/lg-security-lab/issues/118) の研究案を使って、申請集計アプリを課内で共有できるか5軸で判断します。最後に庁内のルールを七項目で点検し、条文案と未決事項をMarkdownで持ち帰れます。

[開催方法・講師用資料・Lab還元手順](docs/workshops/municipal-ai-governance/README.md) ｜ [演習ワークシート](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/worksheet.html) ｜ [演習回答例](docs/workshops/municipal-ai-governance/exercise-answers.md)

### 継続学習：GitHub × AI 勉強会シリーズ

基礎編では、AIと一緒に安全にアプリを開発します。発展編では、品質を確かめ、チームで継続的に開発・改善します。

| 回 | テーマ | 教材 |
|---|---|---|
| 基礎編 第1回 | GitHub × AIではじめるアプリ開発 | [スライド](https://lgug-jp.github.io/github-ai-workshop/01/index.html) |
| 基礎編 第2回 | AIを使いこなす | [スライド](https://lgug-jp.github.io/github-ai-workshop/02/index.html)・[実習プロンプト](docs/02/prompts.md) |
| 基礎編 第3回 | AIと一緒にアプリを開発する | [スライド](https://lgug-jp.github.io/github-ai-workshop/03/index.html) |
| 発展編 第4回 | AIを使い分け、自分の開発環境を育てる | [スライド](https://lgug-jp.github.io/github-ai-workshop/04/index.html)・[AI Workspace](https://lgug-jp.github.io/github-ai-workshop/04/ai-workspace.html) |
| 発展編 第5回 | AI開発の品質を高める | [スライド案](https://lgug-jp.github.io/github-ai-workshop/05/index.html)・[講師ノート](docs/05/instructor-notes.md) |
| 発展編 第6回 | AIと一緒につくる共同開発基盤 | [スライド案](https://lgug-jp.github.io/github-ai-workshop/06/index.html)・[講師ノート](docs/06/instructor-notes.md) |

基礎編は[おみくじ](https://lgug-jp.github.io/github-ai-workshop-demo/)、発展編は[会議室予約の固定版と比較手順](https://github.com/LGUG-jp/github-ai-workshop-demo/blob/914e09e9f29925a1462507055c3b9c1f42c6f2e7/meeting-room/VERSIONS.md)を使います。第4回は開始版Aで案内改善を依頼し、第5回はBとCで二重確定を検証、第6回は仕様変更の相談と引き継ぎを練習します。

途中参加の方は[実習カード](docs/resources/acceptance-card.md)の発展編を開き、ZIPを展開して `meeting-room/index.html` を開きます。1画面で架空の申請者と職員を演じ、再読み込みで初期化します。実際の予約・認証・外部通知はありません。

### 補足教材・技術図解

- [Webアプリはどうやって動くの？](https://lgug-jp.github.io/github-ai-workshop/supplements/web-app-preview/)：ブラウザ・localhost・Python/PHPの導入と起動、ブランチ・Worktreeでの画面比較（第3回の補足）。[実践ガイド](docs/supplements/web-app-preview/guide.md)・[AIへの依頼文集](docs/supplements/web-app-preview/prompts.md)・[講師用ノート](docs/supplements/web-app-preview/instructor-notes.md)。
- [AI Workspace](https://lgug-jp.github.io/github-ai-workshop/04/ai-workspace.html)：AI開発環境と作業工程の動く図解。
- [AI開発環境の選び方と始め方](https://lgug-jp.github.io/github-ai-workshop/supplements/ai-environments/)（第 2〜4 回）　スマホからどのファイルを直せるかを図で試し、おみくじの見出しを変えて抽選まで確かめます。ファイルだけ、閲覧だけでも参加できます。[実習ガイド](https://lgug-jp.github.io/github-ai-workshop/supplements/ai-environments/guide.html)・[講師用ノート](docs/supplements/ai-environments/instructor-notes.md)
- [AIスキルの管理と共有](https://lgug-jp.github.io/github-ai-workshop/supplements/ai-skills/)（第 4・6 回）　会議室予約の確認表から手順書を作り、二つの練習用フォルダで版の違いを見つけ、配り直しと復旧を試します。紙でも参加できます。[実習ガイド](https://lgug-jp.github.io/github-ai-workshop/supplements/ai-skills/guide.html)・[講師用ノート](docs/supplements/ai-skills/instructor-notes.md)
- [補足教材　並行開発（第6回から）](https://lgug-jp.github.io/github-ai-workshop/supplements/parallel-development/index.html)：ブランチの起点、Worktree、合流後の再確認（35分）。

[自治体実践編（90分特別回）](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/index.html) は本編とは別の勉強会です。試作から業務利用までの判断を練習し、庁内ルールの草案を作ります。

### 講師・教材を配布する方へ

開催前に、投影端末で次の教材と実習用ファイルを開いてください。

| 回 | 準備するもの・確認すること |
|---|---|
| 第1〜3回 | [第1回の開発の流れ](https://lgug-jp.github.io/github-ai-workshop/01/index.html#slide-5)、[第2回の実習カード](https://lgug-jp.github.io/github-ai-workshop/02/index.html#slide-24)、[第3回のブランチ](https://lgug-jp.github.io/github-ai-workshop/03/index.html#slide-25)で、図の工程や吹き出しを選んで説明を切り替えます。[第2回の開催準備](docs/02/README.md)・[講師用ノート](docs/02/instructor-notes.md) |
| 第4回 | [講師用ノート](docs/04/instructor-notes.md)に沿って、会議室予約の開始版Aで申請後の案内を確認します。 |
| 第5回 | [講師用ノート](docs/05/instructor-notes.md)に沿って、レビュー用Bと修正版Cで同じ二組を申請し、同じ順番で承認を試します。 |
| 第6回 | [講師用ノート](docs/06/instructor-notes.md)と[実習カード](docs/resources/acceptance-card.md)を用意し、現行仕様と仮押さえの提案を分けて引き継ぐ練習をします。 |

**端末に保存して配布する場合**

- 全6回・補足教材「Webアプリはどうやって動くの？」「並行開発」・AIアプリ開発体験・自治体実践編のスマホ操作には、`docs/assets/slide-swipe.js` と `docs/assets/slide-swipe.css` が必要です。AI Workspaceの工程切り替えにも同じJSを使います。
- 端末に保存するときは `docs/` 以下のフォルダ構成を保ってください。第4回の比較図には `assets/handoff.css` と `assets/handoff.js`、発展編では `assets/booking.css`、第5回では `assets/booking.js` も使います。全6回の全体図には `assets/course-map.css` と `assets/course-map.js`、第1〜4回の図解には `assets/slide-lessons.css` と `assets/slide-lessons.js` が必要です。第1・2回は各回の `images/`、第4回は `04/ai-workspace.html` も一緒に保存してください。開催前に投影端末で図解と画像を開いて確認してください。
- 開発環境とスキル管理の補足教材は、各教材のフォルダ全体と `docs/assets/` の `supplement.css`、`supplement.js`、`slide-swipe.css`、`slide-swipe.js` を一緒に保存してください。開発環境の 9〜12 枚目では、PC の電源と手元だけの変更を切り替えてから、遠隔操作とクラウドを選べます。
- どちらの補足教材も、講師ノートを開いたまま左右キーやスワイプで移動できます。スマホの縦画面では、下に続く内容を縦にスクロールして読めます。
- スキル管理は `docs/supplements/ai-skills/` を `booking-review/SKILL.md`（v2）ごと保存します。v1 はガイド S4 にあります。実物を試す人は [S3 の開始版 A と指定仕様書](docs/supplements/ai-skills/guide.html#check)も許可の範囲で用意してください。
- スライドを作成・修正する方は、[教材デザインガイド](planning/slide-design.md)を参照してください。
- 各回の学習目標・時間配分と今後の構成は [ロードマップ](planning/workshop-roadmap.md) を参照してください。

## ライトニングトーク（LT）

| 回 | 資料 | 公開形式 |
|---|---|---|
| 第1回 | スマホで無料ChatGPTを使ってGitHubやってみた | [公開用PDF](https://lgug-jp.github.io/github-ai-workshop/01/lt/smartphone-chatgpt-github.pdf) |
| 第2回 | Museも使って 自動で動くAI駆動開発 | [ブラウザで閲覧](https://lgug-jp.github.io/github-ai-workshop/02/lt/Muse-Codex-PR-Review-LT.html)・[PDF](https://lgug-jp.github.io/github-ai-workshop/02/lt/Muse-Codex-PR-Review-LT.pdf) |

## この勉強会で大切にしていること

- プログラミングやGitの操作をすべて覚えることを目的としない。
- AIに任せられる作業はAIに任せ、人は目的・要件・制約・成果物の確認と最終判断に集中する。
- 特定のAI製品や開発手法を前提とせず、自分の環境に合うものを選ぶ。
- AIの進化に合わせて、必要な指示やスキル、開発環境を継続的に見直す。
- 実業務データや個人情報を使わず、安全性と品質を意識して開発する。

教材には作成時点の製品仕様や操作例、勉強会独自の整理、講師の実践例が含まれます。所属自治体の規程や利用環境、最新の公式情報を確認して活用してください。

## 教材の改善にご協力ください

本教材は実際のAI開発の経験をもとに作成し、継続的に改善しています。AIや関連技術の進化が速いため、説明が古くなったり、内容に誤りや分かりにくい部分が含まれたりすることもあります。

誤字脱字、技術的な誤り、より分かりやすい説明、実践事例の追加など、改善提案を歓迎します。小さな修正でも、[Issue](https://github.com/LGUG-jp/github-ai-workshop/issues) や [Pull Request](https://github.com/LGUG-jp/github-ai-workshop/pulls) でお気軽にお寄せください。PRの経験がない方はIssueでの提案だけでも歓迎します。

詳しい参加方法は [CONTRIBUTING.md](CONTRIBUTING.md)、AIを用いた教材作成のルールは [AGENTS.md](AGENTS.md) を参照してください。機密情報や脆弱性の報告には [セキュリティポリシー](.github/SECURITY.md) に記載された非公開経路を利用してください。

## 実習用リポジトリ

- [github-ai-workshop-demo](https://github.com/LGUG-jp/github-ai-workshop-demo)：おみくじと会議室予約の実習用アプリ
- 公開画面で試す：[おみくじ](https://lgug-jp.github.io/github-ai-workshop-demo/)・[会議室予約](https://lgug-jp.github.io/github-ai-workshop-demo/meeting-room/)

本リポジトリは教材の管理・公開用です。シリーズでGitHubを使う開発実習では実習用リポジトリを自分のアカウントにForkして使用し、共有リポジトリを無断で変更しないでください。職場研修・体験ワークショップではGitHubの操作を必須としません。

## ディレクトリ構成

```text
github-ai-workshop/
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── LICENSE
├── .github/             # セキュリティポリシー等
├── docs/                # GitHub Pagesの公開対象
│   ├── index.html       # 教材ポータル
│   ├── assets/          # ポータルの画像とスタイル、教材の共通図解
│   ├── resources/       # 各回で共用する実習カード
│   ├── supplements/     # 補足教材・技術図解
│   ├── workshops/       # 単独開催型の職場研修・体験教材
│   │   ├── ai-app-intro/
│   │   └── municipal-ai-governance/
│   ├── 01/              # 第1回スライド・画像
│   ├── 02/              # 第2回スライド・画像・配布資料・ノート
│   ├── 03/              # 第3回スライド
│   ├── 04/              # 第4回スライド・AI Workspace・ノート
│   ├── 05/              # 品質とレビューのスライド案・ノート
│   └── 06/              # 共同開発のスライド案・ノート
└── planning/
    ├── workshop-roadmap.md
    ├── slide-design.md
    └── ai-app-intro-plan.md
```

全6回・補足教材「Webアプリはどうやって動くの？」「並行開発」・AIアプリ開発体験・自治体実践編は、スマホでスライドや余白を左にスワイプすると次へ、右にスワイプすると前へ戻れます。画面端やリンク、ボタンを避け、拡大している場合は元の倍率に戻してください。画面下の矢印やキーボードの左右キーでも移動できます。Nキーで講師ノートを表示します。

## ライセンス

本リポジトリの権利を保有するオリジナル部分は、コード（HTML・CSS・JavaScript等の実装）にMIT License、教材コンテンツ（文章・オリジナル図解等）にCC BY 4.0を適用します。第三者の素材、製品画面・ロゴ等には一律にこれらのライセンスを適用しません。詳しくは [LICENSE](LICENSE) を参照してください。

## 公開情報の取り扱い

本リポジトリは **Public（公開）** です。GitHub Pagesの対象外のファイル、コミット履歴、Issue、PR、HTML内の講師用ノートやコメント、画像等も公開されます。

実業務データ、個人情報、参加者情報、認証情報、非公開リポジトリの内部情報、公開許可のない素材・資料は登録しないでください。内部向け資料は公開リポジトリの外で管理します。
