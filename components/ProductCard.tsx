import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { splitPipe } from "@/lib/utils";

export function ProductCard({ p }: { p: Product }){
  const tags = splitPipe(p.tags).slice(0, 3);
  const href = p.type === "monitor" ? `/monitors/${p.slug}` : `/gaming-pc/${p.slug}`;

  return (
    <Link href={href} className="card" style={{ borderRadius: 20 }}>
      <div style={{ position: "relative", height: 150, background: "rgba(255,255,255,0.04)" }}>
        <Image
          src={p.image_url || "https://via.placeholder.com/800x500.png?text=Image"}
          alt={p.name}
          fill
          sizes="(max-width: 880px) 100vw, 380px"
          style={{ objectFit: "cover", opacity: 0.95 }}
        />
      </div>
      <div className="cardInner">
        <div className="kicker">{p.brand} / {p.model_no || p.type}</div>
        <div style={{ fontWeight: 720, marginTop: 6 }}>{p.name}</div>
        {p.price_band && <div className="small" style={{ marginTop: 6 }}>{p.price_band}</div>}
        <div className="row">
          {tags.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>
      </div>
    </Link>
  );
}
