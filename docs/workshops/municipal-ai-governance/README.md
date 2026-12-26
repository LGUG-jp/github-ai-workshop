# 【自治体実践編】安全に始めるAI駆動開発と内製アプリのマネジメント

試作から業務利用までの判断を練習し、庁内ルールの条文案と未決事項を持ち帰る **90 分・単独開催型の特別研修教材** です。
開発する職員・管理職・情報政策担当者が一緒に参加でき、GitHub の操作経験や本編（全 6 回）の受講を前提としません。

## 受講後に残すもの

1. [スライド26](index.html#slide-26)の申請集計を例に、判断と根拠を[ワークシート](worksheet.html)のSTEP 1〜3に記入します。
2. [スライド30](index.html#slide-30)で、同じタブのSTEP 4に課内利用の条文案と、未決事項・確認先・期限を書きます。規程づくりから始める人は[STEP 4](worksheet.html#step4)から使えます。
3. 草案を保存し、庁内で既存規程と照合します。所管部署と決裁権者に確認し、対象・責任・検査・記録・停止条件を補ってください。研修の草案は未承認です。

## 教材ファイル

ブラウザでそのまま開く：[投影用スライド](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/) ｜ [演習ワークシート（入力・印刷用）](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/worksheet.html)

| ファイル | 用途 |
| :--- | :--- |
| [index.html](index.html) | 投影用スライド（全 33 枚・外部通信なし・90 分構成） |
| [worksheet.html](worksheet.html) | 5軸判定・4者の役割・条文案の記入、印刷、草案のMarkdown保存 |
| [instructor-notes.md](instructor-notes.md) | 講師用進行ガイド（90 分タイムテーブル・スライド別解説・想定質問） |
| [exercise-answers.md](exercise-answers.md) | 架空事例（共有フォルダ上の Excel 申請集計アプリ）の演習回答例（3班で4者の役割を検討、条文例付き） |

## 根拠と参照原本（LG-Security-Lab #118）

本教材の整理は、[LG-Security-Lab（Issue #118）](https://github.com/LGUG-jp/lg-security-lab/issues/118) の公開済み研究成果を原本として参照しています（確認日：2026 年 12 月 26 日）。ガイドおよび様式の原本は LG-Security-Lab 側で管理します。

- [自治体における安全な AI 駆動開発の実践研究ガイド（ガイド 12・第 1.1 版）](https://lgug-jp.github.io/lg-security-lab/research/ai-driven-dev/2026/12_safe-ai-driven-development-guide.html)
- [最小運用様式セット（様式 01〜05）](https://github.com/LGUG-jp/lg-security-lab/tree/main/docs/templates/ai-driven-dev)

  - [01 ガイドラインひな形](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/01_ai-driven-development-guideline-template.md)（第1.1版）
  - [02 利用段階と5軸の判断票](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/02_development-and-usage-triage-checklist.md)（第1.1版）
  - [03 レビュー基準と記録票](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/03_ai-generated-code-security-review-criteria.md)（第1.1版）
  - [04 管理台帳と異動・廃止確認票](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/04_inhouse-app-ledger-and-lifecycle.md)（第1.0版）
  - [05 棚卸しと4分類](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/05_shadow-app-inventory-and-remediation-guide.md)（第1.0版）

LGUG-jp「LG-Security-Lab」のガイドと様式（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）を研修用に要約・再構成し、架空事例と条文例を追加しました。起案時にはリンク先の版を再確認してください。

**重要（研究案の位置づけ）**：LG-Security-Lab のガイド・様式は、公開一次資料（デジタル庁 DS-930、総務省ガイドライン等）を踏まえた **研究案・参考ひな形** であり、全国一律の法的規則や強制ルールではありません。研修では「自団体の情報セキュリティポリシー・規程・承認手順に照らして確認する」ことを前提に進めてください。

## 開き方と操作

手元の端末で使う場合は、同じフォルダに `index.html` と `worksheet.html` を配置してブラウザで開きます。いずれも外部ライブラリ・外部通信なしで動作します（外部参考リンクを開く場合を除く）。

- `←` / `→` / `Space`：スライド移動、`Home` / `End`：先頭・末尾、`O`：一覧、`N`：講師ノート、`F`：全画面、`P`：印刷、`?`：操作方法
- 3・4・7・9・13・15・16・19・24・29・31 枚目は図の項目をクリックするか、`Tab` で移動して `Enter` または `Space` で選ぶと、確認例が切り替わります。
- シートは外部送信・自動保存を行いません。スライドのリンクを押すたびに新規シートが開くので、記入中は同じタブに戻ります。閉じる前に全体を印刷・PDF保存するか、STEP 4のみをMarkdownで保存します。保存済みのファイルはシートを消去しても残ります。

## 開催前の安全確認

- 演習では **架空データ（架空市・見本氏名等）のみ** を使用し、実業務データ・個人情報・庁内システム構成・実在アプリ名・内部連絡先は一切入力・共有しないでください。
- 画面投影や配布資料にも、非公開情報を含めないでください。

## 演習で残った疑問を LG-Security-Lab へ返す手順（フィードバック）

研修のディスカッションで「自庁の規程だけでは整理しきれない制度・運用上の疑問」や「様式 01〜05 で不足している観点」が見つかった場合は、以下の手順で非機密化して LG-Security-Lab の研究へ還元できます。

1. **匿名化・抽象化（必須）**：自治体名・部署の固有名・実在システム名・製品契約条件・個人情報・ネットワーク構成詳細・内部連絡先をすべて削除し、「中規模自治体・α モデル想定」「申請受付の集計ツール」のように一般化する。
2. **論点の整理**：(a) どの場面で迷ったか（例：Stage 境界、例外持込、異動時の廃止判断）、(b) どの原本（ガイド 12 の該当節・様式番号）を参照したか、(c) 現場で不足していた説明や選択肢、の 3 点にまとめる。
3. **公開 Issue への投稿**：[LG-Security-Lab の Issues](https://github.com/LGUG-jp/lg-security-lab/issues)（関連：[#118](https://github.com/LGUG-jp/lg-security-lab/issues/118)）へ一般化した疑問として投稿する。公開してよいか迷う内容や脆弱性の懸念は公開 Issue に書かず、所属組織の情報政策部門またはセキュリティ窓口へ非公開で相談する。
