import Link from "next/link";
import { Game } from "@/lib/types";
import { splitPipe } from "@/lib/utils";

export function GameCard({ g }: { g: Game }){
  const who = splitPipe(g.who_for).slice(0, 3);
  return (
    <Link href={`/games/${g.slug}`} className="card" style={{ borderRadius: 20 }}>
      <div className="cardInner">
        <div className="kicker">{g.genre || "Game"} {g.release_date ? ` / ${g.release_date}` : ""}</div>
        <div style={{ fontWeight: 760, fontSize: 16, marginTop: 6 }}>{g.title}</div>
        {g.one_liner && <p className="p">{g.one_liner}</p>}
        <div className="row">
          {who.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>
      </div>
    </Link>
  );
}
