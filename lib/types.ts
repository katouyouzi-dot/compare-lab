export type ProductType = "monitor" | "gaming_pc";

export type Product = {
  id: string;
  type: ProductType;
  brand: string;
  name: string;
  model_no?: string;
  slug: string;
  image_url?: string;
  release_date?: string;
  price_band?: string;
  summary?: string;
  pros?: string;   // '|' separated
  cons?: string;   // '|' separated
  tags?: string;   // '|' separated
  affiliate_amazon?: string;
  affiliate_rakuten?: string;
  affiliate_yodobashi?: string;
  affiliate_bic?: string;
  affiliate_official?: string;
  published?: boolean;

  // monitor fields (optional)
  monitor_size_inch?: number;
  resolution?: string;
  refresh_hz?: number;
  response_ms?: number;
  panel?: string;
  brightness_nits?: number;
  hdr?: string;
  hdmi_count?: number;
  dp_count?: number;
  usb_c_pd_w?: number;
  height_adjust?: boolean;
  speaker?: boolean;

  // gaming pc fields (optional)
  gpu?: string;
  cpu?: string;
  ram_gb?: number;
  ssd_gb?: number;
  ssd_type?: string;
  psu_w?: number;
  case_size?: string;
  wifi?: boolean;
  target_fps?: string;
  noise_note?: string;
};

export type Game = {
  id: string;
  title: string;
  slug: string;
  platforms?: string; // '|' separated
  release_date?: string; // YYYY-MM-DD (推奨)
  genre?: string;
  one_liner?: string;
  who_for?: string; // '|' separated
  good_points?: string; // '|' separated
  weak_points?: string; // '|' separated
  affiliate_amazon?: string;
  affiliate_rakuten?: string;
  affiliate_ps_store?: string;
  affiliate_nintendo?: string;
  affiliate_steam?: string;
  published?: boolean;
};

export type GamesYearly = Record<string, Game[]>; // e.g. { "2025": [...], "2026": [...] }

export type SiteData = {
  generatedAt: string;
  products: Product[];

  // NEW: ゲームは「直近（今月）」と「年別」で分離
  games_recent: Game[];     // 今月の話題
  games_yearly: GamesYearly;// 年別ランキング/まとめ
};
