# Googleスプレッドシート → JSON 書き出し（更新ボタン2つ）

## シート構成（最低限）
- `products` … モニター＆ゲーミングPC
- `games_recent` … 今月の話題（随時更新）
- `games_yearly` … 年別ランキング（固定）

### games_yearly の形
- 1行 = 1ゲーム
- 必須列: `year`（例: 2025, 2026）, `id`, `title`, `slug`, `published` など

## Apps Script の入れ方
1) Googleスプレッドシートで「拡張機能」→「Apps Script」
2) 新規プロジェクトを作成
3) `Code.gs` の中身を丸ごと貼り付け
4) 保存
5) スプレッドシートに戻り、「挿入」→「図形描画」などでボタンを置く
6) ボタン右クリック →「スクリプトを割り当て」
   - ボタン①に `exportRecent()` を割り当て
   - ボタン②に `exportYearly()` を割り当て

## 書き出し先
初期は Google Drive に `site-data/site-data.json` として保存します（上書き）。
公開運用では、このJSONを「公開URL」に置く or GitHubへ同期します。
