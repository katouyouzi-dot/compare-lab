import { readFile } from "node:fs/promises";
import path from "node:path";
import { SiteData, Product, Game, GamesYearly } from "./types";

const DATA_PATH = path.join(process.cwd(), "public", "data", "site-data.json");

export async function getAll(): Promise<SiteData> {
  const raw = await readFile(DATA_PATH, "utf-8");
  const data = JSON.parse(raw) as Partial<SiteData>;

  // products
  const products = ((data.products ?? []) as Product[]).filter(p => (p as any).published !== false);

  // games recent (今月)
  const games_recent = ((data.games_recent ?? []) as Game[]).filter(g => (g as any).published !== false);

  // games yearly (年別)
  const yearly = (data.games_yearly ?? {}) as GamesYearly;
  const games_yearly: GamesYearly = {};
  for (const [year, arr] of Object.entries(yearly)) {
    games_yearly[year] = (arr ?? []).filter(g => (g as any).published !== false);
  }

  // fallback: 古い形式 "games" があった場合は games_recent に入れて互換
  const legacyAny = data as any;
  if (!data.games_recent && Array.isArray(legacyAny.games)) {
    const legacy = (legacyAny.games as Game[]).filter(g => (g as any).published !== false);
    (games_recent as Game[]).push(...legacy);
  }

  return {
    generatedAt: (data.generatedAt as string) || new Date().toISOString(),
    products,
    games_recent,
    games_yearly
  };
}

export async function getProducts(type?: "monitor" | "gaming_pc"): Promise<Product[]> {
  const { products } = await getAll();
  return type ? products.filter(p => p.type === type) : products;
}

export async function getGamesRecent(): Promise<Game[]> {
  const { games_recent } = await getAll();
  return games_recent;
}

export async function getGamesYearly(): Promise<GamesYearly> {
  const { games_yearly } = await getAll();
  return games_yearly;
}

export async function getAllGamesFlattened(): Promise<Game[]> {
  const { games_recent, games_yearly } = await getAll();
  const yearlyAll = Object.values(games_yearly).flat();
  // 重複を slug で除去（recent を優先）
  const map = new Map<string, Game>();
  for (const g of yearlyAll) map.set(g.slug, g);
  for (const g of games_recent) map.set(g.slug, g);
  return Array.from(map.values());
}

export function splitPipe(v?: string): string[] {
  if (!v) return [];
  return String(v).split("|").map(s => s.trim()).filter(Boolean);
}

export function storeLinks(p: Product){
  const links = [
    ["Amazon", p.affiliate_amazon],
    ["楽天", p.affiliate_rakuten],
    ["ヨドバシ", p.affiliate_yodobashi],
    ["ビック", p.affiliate_bic],
    ["公式", p.affiliate_official],
  ] as const;
  return links.filter(([,url]) => !!url) as Array<[string,string]>;
}

export function gameLinks(g: Game){
  const links = [
    ["Amazon", g.affiliate_amazon],
    ["楽天", g.affiliate_rakuten],
    ["PS Store", g.affiliate_ps_store],
    ["Nintendo", g.affiliate_nintendo],
    ["Steam", g.affiliate_steam],
  ] as const;
  return links.filter(([,url]) => !!url) as Array<[string,string]>;
}

// util: 今月（カレンダー月）かどうか
export function isInCurrentMonth(dateStr?: string): boolean {
  if (!dateStr) return true; // ない場合は recent とみなす（運用初期に便利）
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return true;
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}
