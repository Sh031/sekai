import Link from "next/link";
import type { Article } from "@/lib/types";
import { CATEGORY_LABEL, CATEGORY_COLOR, REGION_LABEL } from "@/lib/types";

type Props = {
  article: Article;
};

export default function ArticleCard({ article }: Props) {
  const { hero } = article;
  const heroClass = hero.via
    ? `from-${hero.from} via-${hero.via} to-${hero.to}`
    : `from-${hero.from} to-${hero.to}`;

  return (
    <Link
      href={`/article/${article.id}`}
      className="group relative block rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
    >
      <div
        className={`h-40 sm:h-44 bg-gradient-to-br ${heroClass} relative overflow-hidden`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.45),transparent_55%)]" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <span className="text-3xl font-black tracking-tight drop-shadow-sm leading-tight">
            {article.topic}
          </span>
        </div>
        <div className="absolute top-3 left-4 flex gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${CATEGORY_COLOR[article.category]}`}
          >
            {CATEGORY_LABEL[article.category]}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/85 text-gray-700">
            {REGION_LABEL[article.region]}
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 min-h-[63px]">
          {article.lead}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-3">
            <p className="font-bold text-orange-700 mb-1">
              + ポジティブ
            </p>
            <p className="text-orange-900/80 line-clamp-2">
              {article.positive.angle}
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3">
            <p className="font-bold text-indigo-700 mb-1">
              − ネガティブ
            </p>
            <p className="text-indigo-900/80 line-clamp-2">
              {article.negative.angle}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>{article.publishedAt}</span>
          <span className="font-bold text-pink-600 group-hover:translate-x-1 transition-transform">
            比較を読む →
          </span>
        </div>
      </div>
    </Link>
  );
}
