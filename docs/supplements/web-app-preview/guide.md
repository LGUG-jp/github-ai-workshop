# Webアプリをローカルで確認する実践ガイド

第2.5回の補足教材。Windows 10/11のPowerShellを主な例とし、所属先で許可された端末・AI・ソフトウェアと架空データで実施する。インストール画面・対応版は時期や端末によって異なる。既存のプロジェクトに起動手順がある場合はそちらを優先する。

[動く図解を開く（Pages）](https://lgug-jp.github.io/github-ai-workshop/supplements/web-app-preview/) ｜ [AIへの依頼文集](prompts.md)

## 1. まず、何を動かすか確認

- HTMLを直接開ける場合：ダブルクリックで確認可能。file:// の制約でモジュールやfetchなどが動かない場合はローカルHTTPサーバを使う。
- HTML/CSS/JavaScriptの静的ファイル：Pythonの http.server が候補。
- PHPを含むアプリ：PHPのビルトインサーバ等、PHPを実行できる仕組みが必要。Pythonの静的サーバでPHPソースを配信しない。
- フレームワークやビルド、DBを使うアプリ：READMEや既存の起動コマンドを優先。PHP/Pythonの簡易サーバだけで全アプリが動くわけではない。

いずれも開発・検証用。インターネット公開やファイアウォールの開放は不要。配信対象のフォルダには公開してよいファイルだけを置き、.git、.env、認証情報、実データ、バックアップ、設定ファイルや意図しないリンク先等を配信しない。実行前に生成コードと依存関係・外部通信を確認する。ループバック限定は外部からの接続を抑える設定であり、同じ端末の他のプロセスやブラウザからのアクセス、アプリ自身の外部通信を防ぐ保証ではない。

## 2. ターミナルとPATH

PowerShellを開く。現在地とコマンドの解決先を確認する。

```powershell
Get-Location
Get-Command python,py,php -ErrorAction SilentlyContinue
where.exe python
where.exe php
```

PATHはコマンドの検索先フォルダの一覧。PowerShellのエイリアス・関数やWindowsのアプリ実行エイリアスも影響する。Get-Commandの結果を確認し、where.exeでコマンドが見つからない場合でもインストール済みの可能性がある。

### PATHをGUIで追加する（必要な場合）

1. エクスプローラーで実行ファイルのあるフォルダを確認する。例：C:\tools\php\php.exe なら追加するのは C:\tools\php。
2. スタートメニューで「環境変数」を検索し、ユーザーアカウントの環境変数編集画面を開く。
3. ユーザー環境変数の Path を選び「編集」→「新規」で対象フォルダを追加する。既存の項目は変更・削除しない。既に同じ項目があれば追加しない。
4. OKで確定し、PowerShellやAIツールを起動しているアプリ自体をいったん閉じ、新しく開く。
5. Get-Command と --version で、意図した実行ファイルが使われているか確認する。複数版・実行エイリアスがある場合は、先に原因を調べ、既存の環境をむやみに変えない。

一時的に現在のPowerShellだけで試す例（フォルダが実在し、信頼できる実行ファイルがある場合のみ）：

```powershell
$env:Path = "C:\tools\php;" + $env:Path
php --version
```

この変更は通常、現在のPowerShellとそこから起動するプロセスに限られ、ユーザーPATHを永続変更しない。管理者権限やシステムPATHの変更は原則不要。必要なら理由を説明し、組織の許可を得る。

## 3. Python：静的HTMLを確認する

### 3.1 導入・確認

```powershell
python --version
py --version
Get-Command python,py -ErrorAction SilentlyContinue
```

片方で実体とバージョンが確認できればよい。既存環境があれば優先し、追加導入しない。Microsoft Storeへの誘導だけの場合は実際のPythonが使えるか確認する。

未導入なら [Python公式ダウンロード](https://www.python.org/downloads/windows/) と [WindowsでPythonを使う](https://docs.python.org/ja/3/using/windows.html) を参照し、プロジェクト要件・端末に合うサポート中の安定版を選ぶ。Python Install Managerの案内に従って導入し、安定版ランタイムを用意する。既存の従来型インストーラーを使う環境では、必要に応じてPATH追加の選択肢を確認する。管理者権限やソフト導入の制限は回避しない。インストール後、新しいPowerShellで実体と版を再確認する。PATHに問題があれば第2節を参照し、実行エイリアス・既存版との衝突も確認する。固定のインストールパスを決め打ちしない。

### 3.2 最小の静的サンプル

自分で作成してよい練習用フォルダ（例 C:\workshop\preview\static、書き込み権限がなければ許可された別フォルダ）を作り、index.html をUTF-8で保存する。既存のファイルを上書きしない。

```html
<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<title>練習アプリ</title>
<h1>こんにちは！</h1>
<button onclick="this.textContent='動きました'">押してみる</button>
</html>
```

PowerShellで次を実行する。パスは実際の練習用フォルダに置き換える。

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory "C:\workshop\preview\static"
```

py が利用できる場合は python の代わりに py を使う。起動中はターミナルが待機する。ブラウザで **http://127.0.0.1:8000/** を開く。見出しとボタンが表示され、ボタンを押すと文字が変わることを確認。HTMLを安全な範囲で修正・保存し、再読み込みして変わることを確認する。終わったら起動したターミナルで Ctrl+C。再読み込みして接続できなくなることを確認する（キャッシュ等による表示は別途切り分ける）。

## 4. PHP：サーバ側処理を確認する

### 4.1 導入

```powershell
php --version
Get-Command php -ErrorAction SilentlyContinue
```

既存PHPがあればアプリの要求版を満たすか確認する。未導入なら以下の手順。Windows用公式バイナリを利用できる端末を前提とする。

1. [PHP公式ダウンロード（Windows）](https://www.php.net/downloads.php?os=windows) と [Windowsへの手動インストール](https://www.php.net/manual/ja/install.windows.manual.php) で、要求版、サポート状況、対応アーキテクチャ（一般的なx64端末ならx64版）、CLI用途のNTS版、必要な互換Visual C++ Redistributableを確認する。
2. 許可された方法で公式ZIPを取得。提供されているハッシュ等で取得物を確認し、C:\tools\php など許可されたフォルダへ展開する。既存のPHPを上書きしない。互換ランタイムが必要なら公式案内に従い、追加導入前に許可を得る。
3. php.exe のあるフォルダを第2節の方法でユーザーPATHに追加する。端末を開き直す。
4. 以下で版、設定ファイル、読み込まれた拡張を確認する。

```powershell
php --version
Get-Command php
php --ini
php -m
```

最小のPHPサンプルにDB拡張は不要。アプリに必要な場合のみ、php.iniの配置・extension_dir・必要な拡張を公式資料とプロジェクトの手順に従って確認する。SQLite使用時は pdo_sqlite / sqlite3 のうち必要なものが読み込まれているか確認する。設定ファイルが未配置でも単純なサンプルは動く場合がある。全拡張の有効化やシステムPATHの上書きはしない。PHP設定変更後は新しいプロセスで確認する。

### 4.2 最小のPHPサンプル

別の公開用フォルダ（例 C:\workshop\preview\php-public）を作り、index.php をUTF-8で保存する。

```php
<?php
header('Content-Type: text/html; charset=UTF-8');
echo '<!doctype html><html lang="ja"><meta charset="utf-8"><title>PHP練習</title>';
echo '<h1>PHPが動きました</h1>';
echo '<p>2 + 3 = ' . (2 + 3) . '</p></html>';
```

```powershell
php -S 127.0.0.1:8001 -t "C:\workshop\preview\php-public"
```

ブラウザで **http://127.0.0.1:8001/** を開く。PHPソースそのものではなく「PHPが動きました」「2 + 3 = 5」が表示されることを確認する。停止は起動した端末で Ctrl+C。既存アプリでは -t で指定する公開対象をREADMEに従い決め、DB・機密設定・保存先・ルーティングはプロジェクト指定に従う。

## 5. 変更前後を見比べる

### 5.1 同じ作業フォルダでブランチ切替

```powershell
git status --short
git branch --show-current
git worktree list
```

未コミット・未追跡の変更があればいったん止める。作業の保存方法や切替可否は人と相談する。破棄・強制切替はしない。作業ツリーがクリーンで、mainが別のWorktreeにチェックアウトされていないことを確認してから、必要なら次を実行する。

```powershell
git switch main
git rev-parse HEAD
# ブラウザで再読み込みして確認。必要に応じ再ビルド・再起動。
git switch feature/omikuji
git rev-parse HEAD
# 元の作業ブランチで確認（名前は実際のものに置き換える）。
```

ローカルmainが最新のリモートmainとは限らない。必要なら git fetch origin を実行して比較するコミットを特定する。git pull等で自動的に作業内容を変更する必要はない。静的サーバなら通常は再読み込みで反映されるが、開発サーバ・生成済みファイル・サービスワーカー・キャッシュ等の影響を確認する。比較した要件、対象版、動作結果を記録する。

### 5.2 Worktreeで別フォルダ・別ポート

元の作業ツリーが作業ブランチである例。比較先のディレクトリが存在せず、使用中でないことを確認する。

```powershell
git status --short
git branch --show-current
git worktree list
git rev-parse main
git worktree add --detach ..\app-main main
git worktree list
```

--detach は比較専用にmainのコミットを展開する例。mainブランチ自体を二重にチェックアウトしない。比較したいコミットは明示し、比較用フォルダで作業を続ける場合は別途ブランチ化を検討する。Worktreeは履歴等を共有するが、未コミット変更は各作業ツリー固有。元の作業内容を破棄しない。

静的アプリで各作業ツリーの public/ が安全な配信対象と確認できた場合の例（public がないプロジェクトでは実際の安全な配信先を調べる）。別々のPowerShellを使用する。

```powershell
# 端末A：比較用app-main内から実行
python -m http.server 8000 --bind 127.0.0.1 --directory public
# 端末B：元の作業フォルダ内から実行
python -m http.server 8001 --bind 127.0.0.1 --directory public
```

PHPの場合はそれぞれの端末で php -S 127.0.0.1:8000 -t public と php -S 127.0.0.1:8001 -t public を使う例がある。いずれも既存の起動方式を優先する。別ポートを指定し、既に使用中なら別の空きポートを選ぶ。

ブラウザで http://127.0.0.1:8000/ と http://127.0.0.1:8001/ を別タブで開く。対象コミット、フォルダ、実行コマンド、URLを対応させて記録する。ビルド済み成果物や依存は必要に応じ準備する。DB・保存先を共有しないよう分離し、架空データを使用する。ポートが違ってもCookieや共有DBなどが分離されるとは限らない。

### 5.3 片付け

1. 両方のサーバを起動した端末で Ctrl+C、またはAIが開始した対象プロセスだけを停止する。
2. 比較先フォルダで git status --short --untracked-files=all と必要に応じ git status --ignored を確認し、未コミット・未追跡・無視対象の成果物や必要なデータがないか確認する。必要なファイルは安全に保管する。
3. 元の作業フォルダに戻り、不要であることを人が確認した比較用Worktreeだけを削除する。

```powershell
git worktree remove ..\app-main
git worktree list
```

削除できない場合は原因を確認し、--forceで強制しない。元の作業ツリー・共有ブランチは削除しない。

## 6. よくあるトラブル

| 症状 | 確認すること |
|---|---|
| コマンドが見つからない | Get-Command、where.exe、PATH、実行エイリアス、端末の開き直し |
| localhostにつながらない | 実行環境、サーバ起動、バインドしたアドレスとポート。IPv4に限定した例では127.0.0.1を使用 |
| Address already in use | 別サーバが同じアドレス・ポートを使用。勝手に停止せず、空いているポートを使う |
| 404 | URLのパス、ドキュメントルート、ファイルの存在 |
| PHPが動かない | PHPで起動しているか、php --ini、php -m、アプリの要求版・ルーティング |
| 古い表示 | 保存先、現在のブランチ、配信フォルダ、ビルド、サーバ再起動、キャッシュ |
| JS/CSSがおかしい | Edge/ChromeでF12→Console・Networkを開き、再読み込みしてエラーや取得失敗を確認 |
| AIの起動URLを開けない | AIがローカルPC、WSL、コンテナ、クラウドのどこで実行したか。許可されたプレビューやポート転送が必要な場合がある |

AIに相談する場合は、症状、実行コマンド、環境、URL、該当するエラー、期待する動作を伝える。ログやスクリーンショットに機密情報がないか確認する。

## 7. ローカル確認と公開

localhostは接続する側の環境を指すため、そのURLを他人に送っても同じアプリは通常見られない。公開・配布は組織の規程、権限、品質・セキュリティ確認に従って別途行う。GitHub Pagesは静的サイト向けでPHPのサーバ側処理を実行しない。マージ・デプロイ・実際の公開状態は区別する。


## 8. 便利なGit・GitHub CLIコマンド

以下は自分の練習用リポジトリで実行する例。GitとGitHub CLI（gh）は導入済みとする。共有リポジトリへの書き込みやマージは別途許可を得る。まず `git status --short`、`git branch --show-current`、`git remote -v`、`git worktree list` で作業状態と対象を確認する。未コミット・未追跡の変更があれば保存方法を相談し、無断で捨てない。リモートURLを共有する場合は秘密情報を除く。

| コマンド | 意味 |
|---|---|
| `git status --short` | 未コミット変更を確認 |
| `git branch --show-current` | 現在のブランチを確認 |
| `git remote -v` | リモートの名前と接続先を確認 |
| `git log -1 --oneline` | 現在のコミットを確認 |
| `git fetch origin` | リモート追跡ブランチ等を更新。作業ファイルは原則変更しない |
| `git switch main` | mainへ切り替え |
| `git pull --ff-only origin main` | mainにいる状態でリモートmainを早送り可能な場合のみ取り込み |
| `git merge origin/main` | 現在の作業ブランチへ取得済みのリモートmainを取り込み |
| `gh auth status` | ghの認証状態を確認 |
| `gh pr list` / `gh pr view 12` | PR一覧・指定PRを確認 |
| `gh pr diff 12` | PRの差分を確認 |
| `gh pr checkout 12` / `gh pr co 12` | PRのブランチを手元で確認できるよう切り替える |

PR番号・リモート名・ブランチ名は例。必要に応じ `gh pr view 12 --repo OWNER/REPO` のように対象を明示する。PRのcheckoutはmergeではない。取得したコードは実行前に内容・依存関係・外部通信を確認する。

### mainを最新にする

mainが別Worktreeで使われていないこと、作業ツリーがクリーンであること、originが意図するリモートであることを確認する。次のコマンドは1つずつ実行し、失敗したら次へ進まない。

```powershell
git status --short
git switch main
git fetch origin
git pull --ff-only origin main
git log -1 --oneline
```

fetchはリモートの情報を取得、pullは取得して現在のブランチへ統合する。pullはfetchも行うため、上のfetchは学習用の明示的な確認手順（通常は省略可能）。--ff-onlyで失敗した場合、分岐を調べて相談し、resetや強制pushで解決しない。originが自分のForkの場合は本家の最新とは限らない。本家を取り込む場合はupstream等の実際の接続先・対象ブランチを確認する。

### 作業ブランチに最新のmainを取り込む

作業ツリーがクリーンである場合の例。リポジトリのmerge/rebase方針を優先する。

```powershell
git switch feature/omikuji
git fetch origin
git merge origin/main
git status --short
git log -1 --oneline
```

競合したら内容を確認して解消し、動作確認する。取り込みを中止する場合、merge進行中であれば `git merge --abort` を検討する。既存の変更を破棄しない。特定のコミットだけ必要な場合は `git cherry-pick COMMIT_SHA` が選択肢だが、依存コミットや重複・競合の影響を確認してから行う。最新版を取り込むための通常手順としてはmerge等を優先する。

## 9. 起動コマンドをスクリプトにまとめる

同じ操作を毎回入力する代わりに、プロジェクトに起動用ファイルを用意する。以下はルート直下の public フォルダに安全な静的ファイルだけがある例。配置と内容を確認し、既存ファイルは無断で上書きしない。

### start-preview.bat

```bat
@echo off
cd /d "%~dp0" || exit /b 1
if not exist "public\index.html" (
  echo public/index.html not found.
  pause
  exit /b 1
)
python -m http.server 8000 --bind 127.0.0.1 --directory public
pause
```

ファイルを保存し、許可された環境でダブルクリックまたはコマンドプロンプトから実行。ブラウザで http://127.0.0.1:8000/ を開く。停止は起動した端末でCtrl+C。終了時にバッチの終了確認が表示される場合がある。

### start-preview.ps1

```powershell
param([ValidateRange(1,65535)][int]$Port = 8000)
$root = Join-Path $PSScriptRoot 'public'
if (-not (Test-Path (Join-Path $root 'index.html') -PathType Leaf)) {
    throw 'public/index.html not found'
}
python -m http.server $Port --bind 127.0.0.1 --directory $root
exit $LASTEXITCODE
```

PowerShellで `.\start-preview.ps1` または `.\start-preview.ps1 -Port 8001` と実行する。実行ポリシーで拒否されたら所属先のルールに従い、無断で変更・回避しない。Pythonが使えない場合は導入状況を確認し、pyを使う等の適切な方法に変更する。PHPアプリの場合は公開対象・必要な設定を確認し、起動コマンドを `php -S 127.0.0.1:8000 -t public` 等へ置き換える。起動前に配信対象・外部通信・ポートの空きを確認する。別Worktreeで起動する場合はポートと保存先を分離する。

スクリプトはコマンドを再利用するだけであり、自動的に安全な環境を保証しない。サーバ起動失敗時に既存プロセスを勝手に停止しない。マージ・強制更新・権限変更を起動スクリプトへ混ぜない。


## 参考資料

- [MDN：ウェブのしくみ](https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [MDN：ローカルテストサーバー](https://developer.mozilla.org/ja/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server)
- [Python：WindowsでPythonを使う](https://docs.python.org/ja/3/using/windows.html)
- [Python：http.server](https://docs.python.org/ja/3/library/http.server.html)
- [PHP：Windows用バイナリの手動インストール](https://www.php.net/manual/ja/install.windows.manual.php)
- [PHP：ビルトインウェブサーバー](https://www.php.net/manual/ja/features.commandline.webserver.php)
- [Microsoft Learn：PowerShellの環境変数](https://learn.microsoft.com/ja-jp/powershell/module/microsoft.powershell.core/about/about_environment_variables)
- [GitHub Docs：GitHub Pagesサイトの作成](https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Git：git worktree](https://git-scm.com/docs/git-worktree)

- [Git：git fetch](https://git-scm.com/docs/git-fetch)・[git pull](https://git-scm.com/docs/git-pull)・[git merge](https://git-scm.com/docs/git-merge)
- [GitHub CLI：gh pr checkout](https://cli.github.com/manual/gh_pr_checkout)・[gh pr view](https://cli.github.com/manual/gh_pr_view)

- [Microsoft Learn：PowerShellの実行ポリシー](https://learn.microsoft.com/ja-jp/powershell/module/microsoft.powershell.core/about/about_execution_policies)

参照確認日：2026年12月16日。具体的な版・導入可否・端末制約は開催時に確認すること。説明用のパス・ブランチ名・画面は例であり、実際の環境での成功を保証しない。
