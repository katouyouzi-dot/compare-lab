import { notFound } from "next/navigation";
import Image from "next/image";
import { getProducts, splitPipe, storeLinks } from "@/lib/data";
import { StoreButtons } from "@/components/StoreButtons";

export async function generateStaticParams(){
  const monitors = await getProducts("monitor");
  return monitors.map(m => ({ slug: m.slug }));
}

export default async function MonitorDetail({ params }: { params: { slug: string } }){
  const monitors = await getProducts("monitor");
  const p = monitors.find(x => x.slug === params.slug);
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
            src={p.image_url || "https://via.placeholder.com/1200x700.png?text=Monitor"}
            alt={p.name}
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="cardInner">
          <div className="kicker">モニター / {p.brand} / {p.model_no}</div>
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
            <div className="kicker">スペック</div>
            <table className="table">
              <tbody>
                <tr><th>サイズ</th><td>{p.monitor_size_inch ?? "-"} inch</td></tr>
                <tr><th>解像度</th><td>{p.resolution ?? "-"}</td></tr>
                <tr><th>リフレッシュ</th><td>{p.refresh_hz ?? "-"} Hz</td></tr>
                <tr><th>応答速度</th><td>{p.response_ms ?? "-"} ms</td></tr>
                <tr><th>パネル</th><td>{p.panel ?? "-"}</td></tr>
                <tr><th>USB-C</th><td>{(p.usb_c_pd_w ?? 0) > 0 ? `PD ${p.usb_c_pd_w}W` : "-"}</td></tr>
                <tr><th>高さ調整</th><td>{p.height_adjust ? "あり" : "なし"}</td></tr>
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
