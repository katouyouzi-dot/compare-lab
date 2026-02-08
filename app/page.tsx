import Link from "next/link";
import { getAll } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { GameCard } from "@/components/GameCard";

export default async function HomePage() {
  const { products, games_recent, games_yearly, generatedAt } = await getAll();
  const monitors = products.filter(p => p.type === "monitor").slice(0, 6);
  const pcs = products.filter(p => p.type === "gaming_pc").slice(0, 6);
  const hotGames = games_recent.slice(0, 10);
  const years = Object.keys(games_yearly).sort((a,b)=>Number(b)-Number(a));

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">家電×ゲーム 比較・レビュー</div>
          <h1 className="h1">最先端UIで、迷う時間を減らす。</h1>
          <p className="p">
            モニター（万能）とゲーミングPC、話題ゲームを「比較→納得→購入」まで一直線に。
            <span className="small"> データ更新: {new Date(generatedAt).toLocaleString("ja-JP")}</span>
          </p>

          <div className="row">
            <Link className="btn" href="/monitors/compare">モニター比較へ</Link>
            <Link className="btn" href="/gaming-pc/compare">ゲーミングPC比較へ</Link>
            <Link className="btn" href="/games">今月の話題ゲーム</Link>
            {years.length > 0 && <Link className="btn" href={`/games/year/${years[0]}`}>年間ランキング</Link>}
          </div>
        </div>
      </section>

      <section className="grid bento">
        <div className="card" style={{ gridColumn: "span 7" }}>
          <div className="cardInner">
            <div className="kicker">モニター（万能）</div>
            <h2 className="h2">今週の注目</h2>
            <div className="hr" />
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
              {monitors.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          </div>
        </div>

        <div className="card" style={{ gridColumn: "span 5" }}>
          <div className="cardInner">
            <div className="kicker">ゲーミングPC</div>
            <h2 className="h2">予算別に選ぶ</h2>
            <p className="p">10–15 / 15–20 / 20–30万円のゾーンで比較。</p>
            <div className="row">
              <Link className="btn" href="/gaming-pc#budgets">予算別へ</Link>
              <Link className="btn" href="/gaming-pc/compare">条件フィルタ比較</Link>
            </div>
            <div className="hr" />
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
              {pcs.slice(0, 2).map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          </div>
        </div>

        <div className="card" style={{ gridColumn: "span 12" }}>
          <div className="cardInner">
            <div className="kicker">ゲーム</div>
            <h2 className="h2">今月の話題（随時更新）</h2>
            <div className="hr" />
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
              {hotGames.length ? hotGames.map(g => <GameCard key={g.id} g={g} />) : <p className="p">データ追加で表示されます。</p>}
            </div>

            {years.length > 0 && (
              <>
                <div className="hr" />
                <div className="row">
                  <span className="tag">年間ランキング</span>
                  {years.slice(0,4).map(y => (
                    <Link key={y} className="btn" href={`/games/year/${y}`}>{y}年</Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">運用のコツ</div>
          <h2 className="h2">更新は「データ追加」だけにする</h2>
          <p className="p">
            ゲームは「今月の話題（随時更新）」と「年間ランキング（年別）」を分離。
            それぞれ別の更新ボタンで管理できる設計です。
          </p>
          <div className="row">
            <Link className="btn" href="/about">PR表記 / 免責</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
