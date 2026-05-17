"use client";

import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import type { Article, Category } from "@/lib/types";
import { CATEGORY_LABEL } from "@/lib/types";

type Props = {
  articles: Article[];
};

type FilterValue = "all" | Category;

const FILTERS: { value: FilterValue; label: string; color: string }[] = [
  {
    value: "all",
    label: "すべて",
    color: "from-pink-500 via-yellow-400 to-cyan-500",
  },
  { value: "politics", label: "政治", color: "from-rose-500 to-red-500" },
  { value: "economy", label: "経済", color: "from-amber-500 to-orange-500" },
  { value: "tech", label: "テクノロジー", color: "from-cyan-500 to-blue-500" },
  { value: "society", label: "社会", color: "from-violet-500 to-purple-500" },
  {
    value: "environment",
    label: "環境",
    color: "from-emerald-500 to-teal-500",
  },
  { value: "culture", label: "文化", color: "from-fuchsia-500 to-pink-500" },
];

export default function CategoryFilter({ articles }: Props) {
  const [active, setActive] = useState<FilterValue>("all");

  const filtered = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category === active);
  }, [articles, active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => {
          const isActive = active === f.value;
          const count =
            f.value === "all"
              ? articles.length
              : articles.filter((a) => a.category === f.value).length;
          return (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={
                isActive
                  ? `px-4 py-2 rounded-full text-sm font-bold text-white shadow-lg bg-gradient-to-r ${f.color} transition`
                  : "px-4 py-2 rounded-full text-sm font-bold text-gray-600 bg-white/80 hover:bg-white border border-gray-200 transition"
              }
              aria-pressed={isActive}
            >
              {f.label}
              <span
                className={
                  isActive
                    ? "ml-1.5 text-xs opacity-90"
                    : "ml-1.5 text-xs text-gray-400"
                }
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          このカテゴリの記事はまだありません。
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}

// Keep label utilities exported for any future deep linking
export { CATEGORY_LABEL };
