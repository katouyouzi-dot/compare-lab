import Link from "next/link";
import { getProducts } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

function inBudget(p: any, min: number, max: number){
  const band = String(p.price_band || "");
  // rough parse: take first number like 200,000
  const m = band.replace(/[,，]/g,"").match(/(\d{2,3})000/);
  const v = m ? Number(m[1]) * 1000 : null;
  if (!v) return false;
  return v >= min && v < max;
}

export default async function GamingPcPage(){
  const pcs = await getProducts("gaming_pc");

  const b1 = pcs.filter(p => inBudget(p, 100000, 150000)).slice(0, 6);
  const b2 = pcs.filter(p => inBudget(p, 150000, 200000)).slice(0, 6);
  const b3 = pcs.filter(p => inBudget(p, 200000, 300000)).slice(0, 6);

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">ゲーミングPC</div>
          <h1 className="h2" style={{ fontSize: 34 }}>予算別＋条件フィルタで最短到達</h1>
          <p className="p">
            GPU/CPU/RAM/SSDを中心に、モデル差が出やすいポイントを比較しやすく設計。
          </p>
          <div className="row" id="budgets">
            <Link className="btn" href="/gaming-pc/compare">条件フィルタ比較</Link>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">予算別</div>

          <div className="hr" />
          <h2 className="h2">10–15万円</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
            {b1.length ? b1.map(p => <ProductCard key={p.id} p={p} />) : <p className="p">データ追加で自動表示されます。</p>}
          </div>

          <div className="hr" />
          <h2 className="h2">15–20万円</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
            {b2.length ? b2.map(p => <ProductCard key={p.id} p={p} />) : <p className="p">データ追加で自動表示されます。</p>}
          </div>

          <div className="hr" />
          <h2 className="h2">20–30万円</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
            {b3.length ? b3.map(p => <ProductCard key={p.id} p={p} />) : <p className="p">データ追加で自動表示されます。</p>}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardInner">
          <div className="kicker">一覧</div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
            {pcs.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
