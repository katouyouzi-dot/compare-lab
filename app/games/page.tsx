import Link from "next/link";
import { getGamesRecent, getGamesYearly } from "@/lib/data";
import { GameCard } from "@/components/GameCard";

export default async function GamesPage(){
  const games = await getGamesRecent();
  const yearly = await getGamesYearly();
  const years = Object.keys(yearly).sort((a,b)=>Number(b)-Number(a));

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">ゲーム</div>
          <h1 className="h2" style={{ fontSize: 34 }}>今月の話題ソフト（随時更新）</h1>
          <p className="p">「今月（カレンダー月）」扱いのデータだけを出します。年別は別ページ。</p>
          {years.length > 0 && (
            <div className="row">
              <span className="tag">年間ランキング</span>
              {years.slice(0,6).map(y => <Link key={y} className="btn" href={`/games/year/${y}`}>{y}年</Link>)}
            </div>
          )}
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">今月</div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
            {games.length ? games.map(g => <GameCard key={g.id} g={g} />) : <p className="p">今月分のデータがありません（games_recent に追加してください）。</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
