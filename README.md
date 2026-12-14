# GitHub × AI 勉強会資料（github-ai-workshop）

## 目的

本リポジトリは、LGUG-jp における「GitHub × AI 勉強会」の資料（HTMLスライド、インタラクティブな図解教材、講師用ノート、ロードマップ、共通テンプレート等）を継続的に作成・更新・公開するための管理用リポジトリです。

GitHub Pages を通じて参加者がブラウザで教材を閲覧できる環境を整備するとともに、勉強会資料の作成・改善自体を GitHub と AI を活用した開発の実践事例とすることを目的としています。

## 対象者

- 主な対象者：非エンジニアの自治体職員等
- GitHub や AI を活用したアプリ開発・共同開発の基礎を学びたい方

## 勉強会全体の構成

| 回 | テーマ | 状態 |
|---|---|---|
| 第1回 | GitHub × AIではじめるアプリ開発 | 公開中（[HTMLスライド](docs/01/01-index.html)） |
| 第2回 | AIを使いこなす | 公開中（[HTMLスライド](docs/02/02-index.html)） |
| 第2.5回 | AI開発の第一歩 | 公開中（[HTMLスライド](docs/02-5/02-5-index-ai-first.html)） |
| 第3回 | AIの開発環境を育てる | 公開中（[HTMLスライド](docs/03/03-index.html)） |
| 第4回 | AI開発の品質を高める | 準備中 |
| 第5回 | AIと一緒につくる共同開発基盤 | 準備中 |

## 教材の閲覧方法

公開されている教材ポータルは、以下の GitHub Pages URL からブラウザで閲覧できます。

- https://lgug-jp.github.io/github-ai-workshop/

## ディレクトリ構成

```text
github-ai-workshop/
├── README.md
├── AGENTS.md
├── CONTRIBUTING.md
├── LICENSE
├── .gitignore
├── .github/          # セキュリティポリシー等のGitHub設定
└── docs/             # GitHub Pagesで公開する教材
    ├── index.html    # 教材ポータル
    └── .nojekyll     # Jekyll無効化設定
```

### 今後の配置方針

教材の整備に合わせて、以下のディレクトリを順次追加・運用する予定です。

- `docs/01/` ～ `docs/05/`（`docs/02-5/` 含む）：各回のHTMLスライド等
- `docs/examples/`：複数回で再利用する図解・デモ教材
- `docs/assets/`：公開教材で使用する共通CSS・JavaScript・画像等
- `instructor/`：公開可能な講師用ノート・進行ガイド
- `planning/`：公開可能なロードマップ・構成案
- `templates/`：教材作成用の共通テンプレート

## 実習用リポジトリとの関係

- **本リポジトリ（`LGUG-jp/github-ai-workshop`）**：勉強会の教材・資料を管理・公開するリポジトリ
- **実習用リポジトリ（[`LGUG-jp/github-ai-workshop-demo`](https://github.com/LGUG-jp/github-ai-workshop-demo)）**：参加者が実際に手を動かして開発実習を行うためのリポジトリ

役割を明確に分離しており、実習中の変更は実習用リポジトリで行います。

## 教材の作成・改善への参加方法

Issue や Pull Request を通じた教材の改善を歓迎します。作業手順やルールについては [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。
AI を活用して教材を作成・修正する場合は、[AGENTS.md](AGENTS.md) のルールに従ってください。

## ライセンス

現在、コード部分（MIT License）と教材コンテンツ部分（CC BY 4.0）の適用を含め、責任者にて最終確認中です。詳細は [LICENSE](LICENSE) を参照してください。

## 公開情報の取り扱い

本リポジトリは **Public（公開）** です。GitHub Pages の対象外となるファイル、コミット履歴、Issue、Pull Request 等もすべて公開されます。

以下の情報は登録しないでください。

- 自治体の実業務データ
- 個人情報・参加者情報
- トークン・APIキー・認証情報
- 非公開リポジトリの内部情報
- 公開許可を得ていない講師用資料
- 個人環境の機密設定・公開を前提としていない調査記録

HTML内に埋め込まれた講師用ノート、JavaScript、コメント、画像等も公開対象として扱います。
