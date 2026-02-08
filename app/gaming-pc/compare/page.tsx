import { getProducts } from "@/lib/data";
import { GamingPcCompareClient } from "@/components/FilterClient";

export default async function GamingPcComparePage(){
  const pcs = await getProducts("gaming_pc");
  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">ゲーミングPC比較</div>
          <h1 className="h2" style={{ fontSize: 34 }}>GPU/メモリで即フィルタ</h1>
          <p className="p">“似てるけど違う”を最短で見抜く比較ページ。</p>
        </div>
      </section>
      <GamingPcCompareClient items={pcs} />
    </div>
  );
}
