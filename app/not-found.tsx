import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <p className="text-7xl sm:text-9xl font-black sekai-logo mb-6">404</p>
      <h1 className="text-2xl sm:text-3xl font-black mb-3">
        記事が見つかりませんでした
      </h1>
      <p className="text-gray-600 mb-8">
        お探しのページは存在しないか、移動された可能性があります。
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 text-white font-bold shadow-lg hover:opacity-90 transition"
      >
        トップへ戻る
      </Link>
    </div>
  );
}
