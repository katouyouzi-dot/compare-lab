import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";

export const metadata: Metadata = {
  title: "家電×ゲーム 比較・レビュー",
  description: "モニター・ゲーミングPC・話題ゲームの比較/レビュー/購入導線サイト（データ駆動）"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="nav">
          <div className="navInner">
            <Link href="/" className="brand" aria-label="トップへ">
              <span style={{
                width: 26, height: 26, borderRadius: 10,
                background: "linear-gradient(135deg, rgba(120,100,255,0.9), rgba(0,220,255,0.85))",
                display: "inline-block"
              }} />
              <span>比較Lab</span>
            </Link>
            <SearchBar />
            <nav className="row" aria-label="主要ナビ">
              <Link className="btn" href="/monitors">モニター</Link>
              <Link className="btn" href="/gaming-pc">ゲーミングPC</Link>
              <Link className="btn" href="/games">今月ゲーム</Link>
              <Link className="btn" href="/games/year/2025">年間</Link>
              <Link className="btn" href="/about">PR/免責</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
