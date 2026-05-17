import type { Perspective } from "@/lib/types";
import PerspectiveBadge from "./PerspectiveBadge";
import SourcePanel from "./SourcePanel";

type Props = {
  positive: Perspective;
  negative: Perspective;
};

export default function ComparisonView({ positive, negative }: Props) {
  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <PerspectivePanel data={positive} variant="positive" />
      <PerspectivePanel data={negative} variant="negative" />
    </div>
  );
}

type PanelProps = {
  data: Perspective;
  variant: "positive" | "negative";
};

function PerspectivePanel({ data, variant }: PanelProps) {
  const tone =
    variant === "positive"
      ? "bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 border-orange-200"
      : "bg-gradient-to-br from-indigo-50 via-blue-50 to-violet-50 border-indigo-200";

  const accent =
    variant === "positive"
      ? "from-orange-500 via-rose-500 to-pink-500"
      : "from-indigo-600 via-blue-500 to-violet-600";

  const angleTone =
    variant === "positive" ? "text-orange-700" : "text-indigo-700";

  return (
    <article
      className={`rounded-3xl border ${tone} p-6 sm:p-8 shadow-lg flex flex-col`}
    >
      <div className="flex items-center justify-between mb-4">
        <PerspectiveBadge variant={variant} />
        <span className={`text-xs font-bold uppercase ${angleTone}`}>
          {variant === "positive" ? "ANGLE +" : "ANGLE −"}
        </span>
      </div>

      <p className={`text-sm font-bold ${angleTone} mb-2`}>{data.angle}</p>

      <h2
        className={`text-xl sm:text-2xl font-black leading-snug bg-gradient-to-r ${accent} bg-clip-text text-transparent`}
      >
        {data.title}
      </h2>

      <p className="mt-4 text-sm sm:text-base text-gray-700 font-bold leading-relaxed">
        {data.summary}
      </p>

      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-gray-800">
        {data.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-6">
        <SourcePanel
          source={data.source}
          sourceUrl={data.sourceUrl}
          publishedAt={data.publishedAt}
          variant={variant}
        />
      </div>
    </article>
  );
}
