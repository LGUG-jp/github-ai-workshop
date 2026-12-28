# 【自治体実践編】安全に始めるAI駆動開発と内製アプリのマネジメント

試作から業務利用までの判断を練習し、庁内ルールの条文案と未決事項を持ち帰る **90 分・単独開催型の特別研修教材** です。
開発する職員・管理職・情報政策担当者が一緒に参加でき、GitHub の操作経験や本編（全 6 回）の受講を前提としません。

## 受講後に残すもの

1. [スライド 8](index.html#slide-8)で給付額を検算します。[スライド 37](index.html#slide-37)では、架空の申請集計アプリを課内で共有できるか、5 軸で判断し、根拠を[ワークシート](worksheet.html)の STEP 1〜3 に記入します。
2. [スライド 41](index.html#slide-41)からは、同じタブの STEP 4 で庁内のルールを七項目で点検します。優先する一条と、未決事項・確認先・期限を書きます。規程づくりから始める人は [STEP 4](worksheet.html#step4) から使えます。
3. 草案を保存し、庁内で既存規程と照合します。所管部署と決裁権者に確認し、対象・責任・検査・記録・停止条件を補ってください。研修の草案は未承認です。

## 教材ファイル

ブラウザでそのまま開く：[投影用スライド](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/) ｜ [演習ワークシート（入力・印刷用）](https://lgug-jp.github.io/github-ai-workshop/workshops/municipal-ai-governance/worksheet.html)

| ファイル | 用途 |
| :--- | :--- |
| [index.html](index.html) | 投影用スライド（全 45 枚・外部通信なし・90 分構成） |
| [worksheet.html](worksheet.html) | 5 軸判定・4 者の役割・七項目の点検・条文案の記入、印刷、草案の Markdown 保存 |
| [instructor-notes.md](instructor-notes.md) | 講師用進行ガイド（90 分タイムテーブル・スライド別解説・想定質問） |
| [exercise-answers.md](exercise-answers.md) | 架空事例（共有フォルダ上の Excel 申請集計アプリ）の演習回答例（3班で4者の役割を検討、条文例付き） |

## 自治体の事例と制度の確認先

2026 年 12 月 28 日確認。事例は実施団体の名前を出さず、業務の内容と確認方法に絞っています。
リンク先の原資料には団体名があるため、投影にはスライドを使ってください。

- **6 枚目：業務の改善**　総務省「[自治体 DX 推進参考事例集の個別事例](https://www.soumu.go.jp/denshijiti/digital_transformation_portal/case/pdf/r07_dx3_29.pdf)」で、避難所の人数報告とプレミアム付き商品券の予約を扱っています。2 枚目で紹介する操作の自動化については、同省「[自治体における RPA 導入ガイドブック](https://www.soumu.go.jp/main_content/000731625.pdf)」も参照できます。
- **7〜8 枚目：算定誤りと検算**　自治体が 2025 年 5 月 22 日に公表した給食費補助の算定誤りでは、計算に使う単価を取り違えました。次の検算演習は別の架空事例です。参照先のずれ、金額、補助率は研修用に設定しました。
- **10 枚目：試作と本運用**　サイボウズ「[4 つの自治体に学ぶ！ kintone 全庁 DX 事例集](https://kintone.cybozu.co.jp/material/kintone_local_government_DX.pdf)」の本運用申請と棚卸しの例。特定の製品や申請方式を前提にはしません。
- **12〜14 枚目：根拠と適用範囲**　総務省「[地方公共団体におけるサイバーセキュリティ対策について](https://www.soumu.go.jp/main_content/001077596.pdf)」の地方自治法第 244 条の 5・第 244 条の 6、個人情報保護委員会「[事務対応ガイド（行政機関等向け）](https://www.ppc.go.jp/files/pdf/261201_koutekibumon_jimutaiou_guide.pdf)」の保有の制限と安全管理措置を参照してください。デジタル庁の[政府向けルールと参考資料](https://www.digital.go.jp/resources/standard_guidelines)は、文書ごとに対象と位置づけが異なります。

個別ツールのリスクは 5 軸で判定し（ガイド 12 の 4.1 節）、庁内のルールは七項目で点検します（4.2 節）。変更時や停止後の再検証は様式 02、技術レビューは様式 03、手作業への復帰訓練と再開判断は様式 04 に記録します。

## 根拠と参照原本（LG-Security-Lab #118）

[LG-Security-Lab（Issue #118）](https://github.com/LGUG-jp/lg-security-lab/issues/118) の研究成果と[第 1.2 版の改訂内容](https://github.com/LGUG-jp/lg-security-lab/pull/150)を参照しています（確認日：2026 年 12 月 28 日）。ガイドおよび様式の原本は LG-Security-Lab 側で管理します。

- [自治体における安全な AI 駆動開発の実践研究ガイド（ガイド 12・第 1.2 版）](https://lgug-jp.github.io/lg-security-lab/research/ai-driven-dev/2026/12_safe-ai-driven-development-guide.html)
- [最小運用様式セット（様式 01〜05）](https://github.com/LGUG-jp/lg-security-lab/tree/main/docs/templates/ai-driven-dev)

  - [01 ガイドラインひな形](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/01_ai-driven-development-guideline-template.md)（第1.2版）
  - [02 利用段階と5軸の判断票・再検証欄](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/02_development-and-usage-triage-checklist.md)（第1.2版）
  - [03 レビュー基準と記録票](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/03_ai-generated-code-security-review-criteria.md)（第1.1版）
  - [04 管理台帳、異動・廃止確認票、復帰訓練と再開の記録](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/04_inhouse-app-ledger-and-lifecycle.md)（第1.2版）
  - [05 棚卸しと4分類](https://github.com/LGUG-jp/lg-security-lab/blob/main/docs/templates/ai-driven-dev/05_shadow-app-inventory-and-remediation-guide.md)（第1.2版）

LGUG-jp「LG-Security-Lab」のガイドと様式（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）を研修用に要約・再構成し、架空事例と条文例を追加しました。起案時にはリンク先の版を再確認してください。

**重要（研究案の位置づけ）**：LG-Security-Lab のガイド・様式は、公開一次資料（デジタル庁 DS-930、総務省ガイドライン等）を踏まえた **研究案・参考ひな形** であり、全国一律の法的規則や強制ルールではありません。研修では「自団体の情報セキュリティポリシー・規程・承認手順に照らして確認する」ことを前提に進めてください。

## 開き方と操作

手元の端末では `docs` フォルダの構成を保ち、この研修の `index.html` と `worksheet.html` をブラウザで開きます。スワイプ操作には `docs/assets/slide-swipe.js` と `docs/assets/slide-swipe.css` を使います。外部の参考リンクを開かなければ、オフラインでも利用できます。

- `←` / `→` / `Space`：スライド移動、`Home` / `End`：先頭・末尾、`O`：一覧、`N`：講師ノート、`F`：全画面、`P`：印刷、`?`：操作方法
- 4・8・11・16・18・21・23・24・27・32・40・43 枚目は図の項目をクリックするか、`Tab` で移動して `Enter` または `Space` で選ぶと、確認例が切り替わります。8 枚目の印刷には検算の答えも載ります。
- シートは外部送信・自動保存を行いません。スライドのリンクを押すたびに新規シートが開くので、記入中は同じタブに戻ります。閉じる前に全体を印刷・PDF保存するか、STEP 4のみをMarkdownで保存します。保存済みのファイルはシートを消去しても残ります。

## 開催前の安全確認

- 演習では **架空データ（架空市・見本氏名等）のみ** を使用し、実業務データ・個人情報・庁内システム構成・実在アプリ名・内部連絡先は一切入力・共有しないでください。
- 画面投影や配布資料にも、非公開情報を含めないでください。

## 演習で残った疑問を LG-Security-Lab へ返す手順（フィードバック）

研修のディスカッションで「自庁の規程だけでは整理しきれない制度・運用上の疑問」や「様式 01〜05 で不足している観点」が見つかった場合は、以下の手順で非機密化して LG-Security-Lab の研究へ還元できます。

1. **匿名化・抽象化（必須）**：自治体名・部署の固有名・実在システム名・製品契約条件・個人情報・ネットワーク構成詳細・内部連絡先をすべて削除し、「中規模自治体・α モデル想定」「申請受付の集計ツール」のように一般化する。
2. **論点の整理**：(a) どの場面で迷ったか（例：Stage 境界、例外持込、異動時の廃止判断）、(b) どの原本（ガイド 12 の該当節・様式番号）を参照したか、(c) 現場で不足していた説明や選択肢、の 3 点にまとめる。
3. **公開 Issue への投稿**：[LG-Security-Lab の Issues](https://github.com/LGUG-jp/lg-security-lab/issues)（関連：[#118](https://github.com/LGUG-jp/lg-security-lab/issues/118)）へ一般化した疑問として投稿する。公開してよいか迷う内容や脆弱性の懸念は公開 Issue に書かず、所属組織の情報政策部門またはセキュリティ窓口へ非公開で相談する。
