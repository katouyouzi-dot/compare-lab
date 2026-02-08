import Link from "next/link";
import { getAll, getAllGamesFlattened, splitPipe } from "@/lib/data";

type Props = { searchParams: { q?: string } };

export default async function SearchPage({ searchParams }: Props){
  const q = (searchParams.q ?? "").trim();
  const { products } = await getAll();
  const games = await getAllGamesFlattened();

  const norm = (s: string) => s.toLowerCase();
  const query = norm(q);

  const prodHits = q
    ? products.filter(p => norm(`${p.brand} ${p.name} ${p.model_no ?? ""} ${p.tags ?? ""}`).includes(query))
    : [];
  const gameHits = q
    ? games.filter(g => norm(`${g.title} ${g.genre ?? ""} ${g.platforms ?? ""} ${g.who_for ?? ""}`).includes(query))
    : [];

  return (
    <section className="card">
      <div className="cardInner">
        <div className="kicker">検索</div>
        <h1 className="h2" style={{fontSize: 34}}>「{q || "…"}」の検索結果</h1>

        {!q && <p className="p">上の検索欄からキーワードを入力してください。</p>}

        {!!q && (
          <>
            <div className="hr" />
            <h2 className="h2">製品</h2>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {prodHits.map(p => {
                const href = p.type === "monitor" ? `/monitors/${p.slug}` : `/gaming-pc/${p.slug}`;
                return (
                  <Link key={p.id} href={href} className="card" style={{ borderRadius: 20 }}>
                    <div className="cardInner">
                      <div className="kicker">{p.type}</div>
                      <div style={{ fontWeight: 760 }}>{p.brand} / {p.name}</div>
                      <div className="row">
                        {splitPipe(p.tags).slice(0,3).map(t => <span className="tag" key={t}>{t}</span>)}
                      </div>
                    </div>
                  </Link>
                );
              })}
              {prodHits.length === 0 && <p className="p">該当する製品は見つかりませんでした。</p>}
            </div>

            <div className="hr" />
            <h2 className="h2">ゲーム（今月＋年別）</h2>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
              {gameHits.map(g => (
                <Link key={g.id} href={`/games/${g.slug}`} className="card" style={{ borderRadius: 20 }}>
                  <div className="cardInner">
                    <div className="kicker">{g.genre || "Game"}</div>
                    <div style={{ fontWeight: 760 }}>{g.title}</div>
                    {g.one_liner && <p className="p">{g.one_liner}</p>}
                  </div>
                </Link>
              ))}
              {gameHits.length === 0 && <p className="p">該当するゲームは見つかりませんでした。</p>}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
