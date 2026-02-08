"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { splitPipe } from "@/lib/utils";

type MonitorFilters = {
  q: string;
  minHz: number;
  minInch: number;
  usbC: boolean;
};

type PcFilters = {
  q: string;
  gpu: string;
  minRam: number;
};

export function MonitorCompareClient({ items }: { items: Product[] }){
  const [f, setF] = useState<MonitorFilters>({ q: "", minHz: 0, minInch: 0, usbC: false });

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    return items.filter(p => {
      const hay = `${p.brand} ${p.name} ${p.model_no ?? ""} ${p.panel ?? ""} ${p.resolution ?? ""} ${p.tags ?? ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if ((p.refresh_hz ?? 0) < f.minHz) return false;
      if ((p.monitor_size_inch ?? 0) < f.minInch) return false;
      if (f.usbC && !((p.usb_c_pd_w ?? 0) > 0)) return false;
      return true;
    });
  }, [items, f]);

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div className="card">
        <div className="cardInner">
          <div className="kicker">フィルタ</div>
          <div className="row">
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">検索</span>
              <input className="input" value={f.q} onChange={(e)=>setF(v=>({...v, q: e.target.value}))} />
            </label>
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">最小Hz</span>
              <select className="btn" value={f.minHz} onChange={(e)=>setF(v=>({...v, minHz: Number(e.target.value)}))}>
                <option value={0}>指定なし</option>
                <option value={60}>60+</option>
                <option value={120}>120+</option>
                <option value={144}>144+</option>
                <option value={165}>165+</option>
                <option value={240}>240+</option>
              </select>
            </label>
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">最小インチ</span>
              <select className="btn" value={f.minInch} onChange={(e)=>setF(v=>({...v, minInch: Number(e.target.value)}))}>
                <option value={0}>指定なし</option>
                <option value={24}>24+</option>
                <option value={27}>27+</option>
                <option value={32}>32+</option>
              </select>
            </label>
            <label className="pill" style={{ padding: 8, cursor: "pointer" }}>
              <input type="checkbox" checked={f.usbC} onChange={(e)=>setF(v=>({...v, usbC: e.target.checked}))} />
              <span className="small">USB-C給電あり</span>
            </label>
            <span className="tag">結果: {results.length}件</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="cardInner">
          <div className="kicker">比較（抜粋）</div>
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>製品</th>
                  <th>サイズ</th>
                  <th>解像度</th>
                  <th>Hz</th>
                  <th>パネル</th>
                  <th>USB-C</th>
                  <th>価格帯</th>
                </tr>
              </thead>
              <tbody>
                {results.map(p => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/monitors/${p.slug}`} style={{ fontWeight: 700 }}>{p.brand} {p.name}</Link>
                      <div className="small">{splitPipe(p.tags).slice(0,3).join(" / ")}</div>
                    </td>
                    <td>{p.monitor_size_inch ?? "-"}</td>
                    <td>{p.resolution ?? "-"}</td>
                    <td>{p.refresh_hz ?? "-"}</td>
                    <td>{p.panel ?? "-"}</td>
                    <td>{(p.usb_c_pd_w ?? 0) > 0 ? `PD ${p.usb_c_pd_w}W` : "-"}</td>
                    <td>{p.price_band ?? "-"}</td>
                  </tr>
                ))}
                {results.length === 0 && (
                  <tr><td colSpan={7} className="small">条件に合う製品がありません。</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GamingPcCompareClient({ items }: { items: Product[] }){
  const gpus = useMemo(() => {
    const set = new Set<string>();
    items.forEach(p => { if (p.gpu) set.add(p.gpu); });
    return ["", ...Array.from(set)];
  }, [items]);

  const [f, setF] = useState<PcFilters>({ q: "", gpu: "", minRam: 0 });

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    return items.filter(p => {
      const hay = `${p.brand} ${p.name} ${p.model_no ?? ""} ${p.gpu ?? ""} ${p.cpu ?? ""} ${p.tags ?? ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (f.gpu && p.gpu !== f.gpu) return false;
      if ((p.ram_gb ?? 0) < f.minRam) return false;
      return true;
    });
  }, [items, f]);

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div className="card">
        <div className="cardInner">
          <div className="kicker">フィルタ</div>
          <div className="row">
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">検索</span>
              <input className="input" value={f.q} onChange={(e)=>setF(v=>({...v, q: e.target.value}))} />
            </label>
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">GPU</span>
              <select className="btn" value={f.gpu} onChange={(e)=>setF(v=>({...v, gpu: e.target.value}))}>
                {gpus.map(g => <option key={g} value={g}>{g || "指定なし"}</option>)}
              </select>
            </label>
            <label className="pill" style={{ padding: 8 }}>
              <span className="small">最小RAM</span>
              <select className="btn" value={f.minRam} onChange={(e)=>setF(v=>({...v, minRam: Number(e.target.value)}))}>
                <option value={0}>指定なし</option>
                <option value={16}>16GB+</option>
                <option value={32}>32GB+</option>
                <option value={64}>64GB+</option>
              </select>
            </label>
            <span className="tag">結果: {results.length}件</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="cardInner">
          <div className="kicker">比較（抜粋）</div>
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>製品</th>
                  <th>GPU</th>
                  <th>CPU</th>
                  <th>RAM</th>
                  <th>SSD</th>
                  <th>目安</th>
                  <th>価格帯</th>
                </tr>
              </thead>
              <tbody>
                {results.map(p => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/gaming-pc/${p.slug}`} style={{ fontWeight: 700 }}>{p.brand} {p.name}</Link>
                      <div className="small">{splitPipe(p.tags).slice(0,3).join(" / ")}</div>
                    </td>
                    <td>{p.gpu ?? "-"}</td>
                    <td>{p.cpu ?? "-"}</td>
                    <td>{p.ram_gb ?? "-"}</td>
                    <td>{p.ssd_gb ? `${p.ssd_gb}GB` : "-"}</td>
                    <td>{p.target_fps ?? "-"}</td>
                    <td>{p.price_band ?? "-"}</td>
                  </tr>
                ))}
                {results.length === 0 && (
                  <tr><td colSpan={7} className="small">条件に合う製品がありません。</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
