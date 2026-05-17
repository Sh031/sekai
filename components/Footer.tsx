export default function Footer() {
  return (
    <footer
      id="about"
      className="mt-24 border-t border-white/40 bg-white/60 backdrop-blur"
    >
      <div className="rainbow-divider" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-2xl font-black sekai-logo">SEKAI</p>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            国際ニュースを「ポジティブな視点」と「ネガティブな視点」の両眼で読み比べる、日本語のキュレーションメディアです。世界を一面的に消費しないために。
          </p>
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800 mb-3">SEKAIについて</p>
          <ul className="text-sm text-gray-600 space-y-2 leading-relaxed">
            <li>同じトピックに対する対立する視点の記事を並列表示</li>
            <li>主要記事はすべて日本語で要約・翻訳</li>
            <li>ソース元（BBC・Reuters・AP・Guardian 等）を明記し原文へリンク</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800 mb-3">免責事項</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            本サイトに掲載されている記事は、メディアリテラシー教育とプロトタイプ実装を目的とした
            <span className="font-bold text-rose-600">サンプルデータ</span>
            です。実在の報道機関名は引用元として示していますが、各記事の文面は本プロジェクト独自に作成したものです。ソース元リンクは各報道機関のトップページに遷移します。
          </p>
        </div>
      </div>
      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-center text-xs text-gray-500">
          <span>© 2026 SEKAI · Built with Next.js & Tailwind CSS</span>
          <span>Open Source · MIT License</span>
        </div>
      </div>
    </footer>
  );
}
