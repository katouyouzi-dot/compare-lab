import Link from "next/link";

export function StoreButtons({ links }: { links: Array<[string,string]> }){
  if (!links.length) return <p className="p">購入リンクは準備中です（データにURLを追加すると表示されます）。</p>;

  return (
    <div className="row">
      {links.map(([label, url]) => (
        <Link
          key={label}
          className="btn"
          href={url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`${label}へ（外部）`}
        >
          {label}で見る →
        </Link>
      ))}
    </div>
  );
}
