import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-white/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-3xl sm:text-4xl font-black tracking-tight sekai-logo">
            SEKAI
          </span>
          <span className="hidden sm:inline-block text-xs sm:text-sm text-gray-500 font-medium leading-tight">
            国際ニュースを
            <br />
            ポジ&ネガの両眼で
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4 text-sm">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold hover:opacity-90 transition"
          >
            トップ
          </Link>
          <a
            href="#about"
            className="px-3 py-1.5 rounded-full text-gray-600 hover:bg-gray-100 transition hidden sm:inline-block"
          >
            SEKAIとは
          </a>
        </nav>
      </div>
      <div className="rainbow-divider" />
    </header>
  );
}
