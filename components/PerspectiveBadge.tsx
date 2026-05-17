type Props = {
  variant: "positive" | "negative";
};

export default function PerspectiveBadge({ variant }: Props) {
  if (variant === "positive") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-white shadow-md">
        <span className="text-base leading-none">+</span>
        ポジティブな視点
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-indigo-500 via-violet-500 to-blue-500 text-white shadow-md">
      <span className="text-base leading-none">−</span>
      ネガティブな視点
    </span>
  );
}
