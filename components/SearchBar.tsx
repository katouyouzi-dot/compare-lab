"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export function SearchBar(){
  const [q, setQ] = useState("");
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form className="pill" onSubmit={onSubmit} role="search" aria-label="サイト内検索">
      <span style={{opacity: .7}}>⌕</span>
      <input
        className="input"
        value={q}
        onChange={(e)=>setQ(e.target.value)}
        placeholder="例: 27インチ 4K / RTX 4070 / Clair Obscur"
        aria-label="検索"
      />
      <button className="btn" type="submit">検索</button>
    </form>
  );
}
