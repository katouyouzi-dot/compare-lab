import fs from "node:fs/promises";
import path from "node:path";

const url = process.env.SITE_DATA_URL;
if (!url) {
  console.error("SITE_DATA_URL が未設定です。例: SITE_DATA_URL='https://.../site-data.json' npm run pull:data");
  process.exit(1);
}

const res = await fetch(url, { headers: { "accept": "application/json" }});
if (!res.ok) {
  console.error("取得に失敗:", res.status, res.statusText);
  process.exit(1);
}

const text = await res.text();
let parsed;
try {
  parsed = JSON.parse(text);
} catch (e) {
  console.error("JSONとして解析できませんでした。URLがJSONを返しているか確認してください。");
  process.exit(1);
}

const outPath = path.join(process.cwd(), "public", "data", "site-data.json");
await fs.writeFile(outPath, JSON.stringify(parsed, null, 2), "utf-8");
console.log("OK: 更新しました ->", outPath);
