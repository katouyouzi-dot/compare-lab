import Link from "next/link";
import { getProducts } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

export default async function MonitorsPage(){
  const monitors = await getProducts("monitor");

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">モニター</div>
          <h1 className="h2" style={{ fontSize: 34 }}>万能に選ぶモニター</h1>
          <p className="p">
            ゲーム/作業/動画のバランス重視。条件フィルタで「あなたの最適解」に寄せます。
          </p>
          <div className="row">
            <Link className="btn" href="/monitors/compare">条件フィルタ比較</Link>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">一覧</div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
            {monitors.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
