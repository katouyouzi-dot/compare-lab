# affiliate-compare-site (家電×ゲーム 比較・レビューサイト)

このプロジェクトは **Next.js(App Router)** で動く、データ駆動の比較サイトです。  
製品追加は **Googleスプレッドシート → (更新ボタン) → JSON書き出し → サイト反映** を想定しています。

---

## 起動
```bash
npm i
npm run dev
```
http://localhost:3000

---

## データ構造（重要）
データは `public/data/site-data.json` にあります。

### NEW（完全置き換え後）
- `games_recent`：**今月（カレンダー月）の話題**（頻繁に更新）
- `games_yearly`：**年別の固定ランキング/まとめ**（年ごとに管理）

```json
{
  "generatedAt": "...",
  "products": [...],
  "games_recent": [...],
  "games_yearly": {
    "2025": [...],
    "2026": [...]
  }
}
```

ページ:
- `/games` … 今月の話題（随時更新）
- `/games/year/2025` … 2025年ランキング

---

## ワンクリック更新（ボタン2つ）
スプレッドシートで管理 → Apps Script にボタンを2つ作ります。

- ボタン①「直近（今月）更新」: games_recent を更新
- ボタン②「年別更新」: games_yearly を更新

Apps Script は、別途こちらで貼り付けるコードをそのままコピペで動きます。

---

## 公開URLからJSONを取り込む（任意）
`scripts/pull-site-data.mjs` は、公開URLのJSONを `public/data/site-data.json` に保存します。

```bash
SITE_DATA_URL="https://example.com/site-data.json" npm run pull:data
```

---

## デプロイ
- Vercel推奨（Next.jsがそのまま動きます）
- GitHubにpush → VercelでImport → 完了
