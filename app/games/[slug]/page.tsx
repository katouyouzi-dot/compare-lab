import { notFound } from "next/navigation";
import { getAllGamesFlattened, splitPipe, gameLinks } from "@/lib/data";
import { StoreButtons } from "@/components/StoreButtons";

export async function generateStaticParams(){
  const games = await getAllGamesFlattened();
  return games.map(g => ({ slug: g.slug }));
}

export default async function GameDetail({ params }: { params: { slug: string } }){
  const games = await getAllGamesFlattened();
  const g = games.find(x => x.slug === params.slug);
  if (!g) return notFound();

  const who = splitPipe(g.who_for);
  const good = splitPipe(g.good_points);
  const weak = splitPipe(g.weak_points);
  const links = gameLinks(g);

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">ゲーム {g.genre ? `/ ${g.genre}` : ""} {g.release_date ? ` / ${g.release_date}` : ""}</div>
          <h1 className="h2" style={{ fontSize: 36 }}>{g.title}</h1>
          {g.one_liner && <p className="p">{g.one_liner}</p>}
          <div className="row">
            {who.map(t => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <div className="cols">
        <section className="card">
          <div className="cardInner">
            <div className="kicker">良いところ</div>
            {good.length ? (
              <ul>
                {good.map(x => <li key={x} style={{ margin: "8px 0" }}>{x}</li>)}
              </ul>
            ) : <p className="p">データに good_points を追加すると表示されます。</p>}
            <div className="hr" />
            <div className="kicker">注意点</div>
            {weak.length ? (
              <ul>
                {weak.map(x => <li key={x} style={{ margin: "8px 0" }}>{x}</li>)}
              </ul>
            ) : <p className="p">データに weak_points を追加すると表示されます。</p>}
          </div>
        </section>

        <section className="card">
          <div className="cardInner">
            <div className="kicker">購入</div>
            <StoreButtons links={links} />
            <p className="small" style={{ marginTop: 10 }}>
              ※価格・在庫・配信状況は各販売ページでご確認ください（PR/広告）。
            </p>

            <div className="hr" />
            <div className="kicker">対応</div>
            <p className="p">{splitPipe(g.platforms).join(" / ") || "データ追加で表示"}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
