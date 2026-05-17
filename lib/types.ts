export type Category =
  | "politics"
  | "economy"
  | "tech"
  | "society"
  | "environment"
  | "culture";

export type Region =
  | "americas"
  | "europe"
  | "asia"
  | "middle-east"
  | "africa"
  | "global";

export type Perspective = {
  title: string;
  summary: string;
  body: string[];
  source: string;
  sourceUrl: string;
  publishedAt: string;
  angle: string;
};

export type GradientPair = {
  from: string;
  via?: string;
  to: string;
};

export type Article = {
  id: string;
  topic: string;
  lead: string;
  category: Category;
  region: Region;
  publishedAt: string;
  hero: GradientPair;
  positive: Perspective;
  negative: Perspective;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  politics: "政治",
  economy: "経済",
  tech: "テクノロジー",
  society: "社会",
  environment: "環境",
  culture: "文化",
};

export const REGION_LABEL: Record<Region, string> = {
  americas: "南北アメリカ",
  europe: "ヨーロッパ",
  asia: "アジア",
  "middle-east": "中東",
  africa: "アフリカ",
  global: "グローバル",
};

export const CATEGORY_COLOR: Record<Category, string> = {
  politics: "bg-rose-100 text-rose-700",
  economy: "bg-amber-100 text-amber-700",
  tech: "bg-cyan-100 text-cyan-700",
  society: "bg-violet-100 text-violet-700",
  environment: "bg-emerald-100 text-emerald-700",
  culture: "bg-fuchsia-100 text-fuchsia-700",
};
