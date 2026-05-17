type Props = {
  source: string;
  sourceUrl: string;
  publishedAt: string;
  variant: "positive" | "negative";
};

export default function SourcePanel({
  source,
  sourceUrl,
  publishedAt,
  variant,
}: Props) {
  const tone =
    variant === "positive"
      ? "border-orange-200 bg-orange-50/70 text-orange-900"
      : "border-indigo-200 bg-indigo-50/70 text-indigo-900";

  const linkTone =
    variant === "positive"
      ? "bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600"
      : "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700";

  return (
    <div className={`rounded-2xl border ${tone} p-4 sm:p-5`}>
      <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">
        Source / 出典
      </p>
      <p className="text-base sm:text-lg font-bold">{source}</p>
      <p className="text-xs opacity-70 mt-1">公開日: {publishedAt}</p>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-bold shadow-md transition ${linkTone}`}
      >
        原文を読む
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17L17 7M17 7H8M17 7V16" />
        </svg>
      </a>
    </div>
  );
}
