import Link from "next/link";
import { notFound } from "next/navigation";
import { getGamesYearly } from "@/lib/data";
import { GameCard } from "@/components/GameCard";

export async function generateStaticParams(){
  const yearly = await getGamesYearly();
  return Object.keys(yearly).map(year => ({ year }));
}

export default async function GamesYearPage({ params }: { params: { year: string } }){
  const yearly = await getGamesYearly();
  const year = params.year;
  const list = yearly[year];
  if (!list) return notFound();

  const years = Object.keys(yearly).sort((a,b)=>Number(b)-Number(a));

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">ゲーム / 年別</div>
          <h1 className="h2" style={{ fontSize: 34 }}>{year}年 年間ランキング / まとめ</h1>
          <p className="p">年単位で固定表示。毎回更新される「今月の話題」は別ページです。</p>
          <div className="row">
            <Link className="btn" href="/games">今月の話題へ</Link>
            <span className="tag">年を切替</span>
            {years.map(y => <Link key={y} className="btn" href={`/games/year/${y}`}>{y}年</Link>)}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">{year}年</div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
            {list.length ? list.map(g => <GameCard key={g.id} g={g} />) : <p className="p">データがありません。</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
