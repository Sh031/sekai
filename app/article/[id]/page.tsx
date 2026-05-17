import Link from "next/link";
import { notFound } from "next/navigation";
import ComparisonView from "@/components/ComparisonView";
import { articles, getArticleById } from "@/data/articles";
import { CATEGORY_LABEL, CATEGORY_COLOR, REGION_LABEL } from "@/lib/types";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) return { title: "記事が見つかりません — SEKAI" };
  return {
    title: `${article.topic} — SEKAI`,
    description: article.lead,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();

  const { hero } = article;
  const heroClass = hero.via
    ? `from-${hero.from} via-${hero.via} to-${hero.to}`
    : `from-${hero.from} to-${hero.to}`;

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-pink-600 hover:text-pink-700 transition"
        >
          ← 一覧に戻る
        </Link>
      </div>

      <header
        className={`relative overflow-hidden rounded-3xl p-8 sm:p-12 mb-8 sm:mb-12 bg-gradient-to-br ${heroClass} text-white shadow-2xl`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_55%)] pointer-events-none" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${CATEGORY_COLOR[article.category]}`}
            >
              {CATEGORY_LABEL[article.category]}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-gray-700">
              {REGION_LABEL[article.region]}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/30 text-white backdrop-blur-sm">
              {article.publishedAt}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight drop-shadow-sm">
            {article.topic}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            {article.lead}
          </p>
        </div>
      </header>

      <ComparisonView
        positive={article.positive}
        negative={article.negative}
      />

      <section className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-white/70 border border-white/40 backdrop-blur">
        <h3 className="text-xl font-black tracking-tight mb-3">
          🌏 SEKAIが大切にしていること
        </h3>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
          同じ出来事でも、立つ位置によって見える景色は大きく変わります。SEKAIは「どちらが正しいか」を決めるためのメディアではありません。
          異なる視点を並べて見ることで、世界の複雑さを受け止め、自分の頭で考えるための材料を提供します。
          各記事末尾の<span className="font-bold">「原文を読む」</span>ボタンから、元の報道機関の記事へ移動できます。
        </p>
      </section>

      <div className="mt-10 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-bold shadow-lg hover:opacity-90 transition"
        >
          ← 他のトピックを見る
        </Link>
      </div>
    </article>
  );
}
