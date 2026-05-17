import CategoryFilter from "@/components/CategoryFilter";
import { articles } from "@/data/articles";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <section className="relative mb-12 sm:mb-16">
        <div className="absolute -z-10 inset-0 blur-3xl opacity-50">
          <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-r from-pink-300 via-yellow-200 to-cyan-300 rounded-[60%]" />
        </div>

        <p className="text-xs sm:text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">
          A New Way To Read The World
        </p>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05]">
          <span className="sekai-logo">SEKAI</span>
          <span className="block text-gray-800 mt-2 text-3xl sm:text-5xl">
            ひとつのニュースを、
          </span>
          <span className="block text-gray-800 text-3xl sm:text-5xl">
            ふたつの目で見る。
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-gray-600 leading-relaxed">
          国際ニュースを「ポジティブな視点」と「ネガティブな視点」の両方で並べて読み比べる、
          日本語のキュレーションメディア。ソース元は明記し、原文へリンクしています。
        </p>

        <div className="mt-8 inline-flex flex-wrap items-center gap-3 text-sm">
          <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 text-white font-bold">
            + ポジティブ視点
          </span>
          <span className="text-gray-400 font-bold">VS</span>
          <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold">
            − ネガティブ視点
          </span>
          <span className="text-gray-500 ml-1">
            すべて日本語で要約し、原文リンクを併記
          </span>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            最新のトピック
          </h2>
          <span className="text-sm text-gray-500">{articles.length} 件</span>
        </div>
        <CategoryFilter articles={articles} />
      </section>
    </div>
  );
}
