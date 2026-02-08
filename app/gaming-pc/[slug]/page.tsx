import { notFound } from "next/navigation";
import Image from "next/image";
import { getProducts, splitPipe, storeLinks } from "@/lib/data";
import { StoreButtons } from "@/components/StoreButtons";

export async function generateStaticParams(){
  const pcs = await getProducts("gaming_pc");
  return pcs.map(p => ({ slug: p.slug }));
}

export default async function GamingPcDetail({ params }: { params: { slug: string } }){
  const pcs = await getProducts("gaming_pc");
  const p = pcs.find(x => x.slug === params.slug);
  if (!p) return notFound();

  const pros = splitPipe(p.pros);
  const cons = splitPipe(p.cons);
  const tags = splitPipe(p.tags);
  const links = storeLinks(p);

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <div style={{ position: "relative", height: 320, background: "rgba(255,255,255,0.04)" }}>
          <Image
            src={p.image_url || "https://via.placeholder.com/1200x700.png?text=Gaming+PC"}
            alt={p.name}
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="cardInner">
          <div className="kicker">ゲーミングPC / {p.brand} / {p.model_no}</div>
          <h1 className="h2" style={{ fontSize: 36 }}>{p.name}</h1>
          {p.summary && <p className="p">{p.summary}</p>}
          <div className="row">
            {tags.map(t => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <div className="cols">
        <section className="card">
          <div className="cardInner">
            <div className="kicker">良い点</div>
            {pros.length ? (
              <ul>
                {pros.map(x => <li key={x} style={{ margin: "8px 0" }}>{x}</li>)}
              </ul>
            ) : <p className="p">データに pros を追加すると表示されます。</p>}
            <div className="hr" />
            <div className="kicker">惜しい点</div>
            {cons.length ? (
              <ul>
                {cons.map(x => <li key={x} style={{ margin: "8px 0" }}>{x}</li>)}
              </ul>
            ) : <p className="p">データに cons を追加すると表示されます。</p>}
          </div>
        </section>

        <section className="card">
          <div className="cardInner">
            <div className="kicker">主要構成</div>
            <table className="table">
              <tbody>
                <tr><th>GPU</th><td>{p.gpu ?? "-"}</td></tr>
                <tr><th>CPU</th><td>{p.cpu ?? "-"}</td></tr>
                <tr><th>RAM</th><td>{p.ram_gb ?? "-"} GB</td></tr>
                <tr><th>SSD</th><td>{p.ssd_gb ? `${p.ssd_gb}GB (${p.ssd_type ?? ""})` : "-"}</td></tr>
                <tr><th>電源</th><td>{p.psu_w ?? "-"} W</td></tr>
                <tr><th>目安</th><td>{p.target_fps ?? "-"}</td></tr>
                <tr><th>価格帯</th><td>{p.price_band ?? "-"}</td></tr>
              </tbody>
            </table>

            <div className="hr" />
            <div className="kicker">購入</div>
            <StoreButtons links={links} />
            <p className="small" style={{ marginTop: 10 }}>
              ※価格・在庫・仕様は各販売ページでご確認ください（PR/広告）。
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
