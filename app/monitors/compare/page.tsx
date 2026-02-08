import { getProducts } from "@/lib/data";
import { MonitorCompareClient } from "@/components/FilterClient";

export default async function MonitorComparePage(){
  const monitors = await getProducts("monitor");
  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div className="cardInner">
          <div className="kicker">モニター比較</div>
          <h1 className="h2" style={{ fontSize: 34 }}>条件フィルタで“万能”を最適化</h1>
          <p className="p">サイズ/Hz/USB-Cなどで絞り込み。製品追加はデータ1行で自動反映。</p>
        </div>
      </section>
      <MonitorCompareClient items={monitors} />
    </div>
  );
}
