interface HighlightsProps {
  highlights: any[];
}

export default function HighlightsSection({ highlights }: HighlightsProps) {
  if (!highlights?.length) return null;

  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-5">Course Highlights</h3>

      <div className="grid md:grid-cols-2 gap-4">
        {highlights.map((highlight) => (
          // <div key={highlight._id} className="flex items-center gap-3">
          <div
            key={highlight._id}
            className="
    flex
    items-center
    gap-3
    rounded-xl
    border
    p-4
    bg-orange-50
  "
          >
            {/* <span className="text-orange-500">✓</span> */}
            <div
              className="
    h-8
    w-8
    rounded-full
    bg-orange-500
    text-white
    flex
    items-center
    justify-center
    shrink-0
  "
            >
              ✓
            </div>

            <span className="text-sm leading-5 font-medium text-slate-700">
              {highlight.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
