"use client";

interface HighlightTitleProps {
  title?: string;        // make optional to avoid undefined crash
  highlight?: string;    // make optional
  color?: string;
  className?: string;
}

export default function HighlightComp({
  title = "",
  highlight = "",
  color = "#FF5300",
  className = "",
}: HighlightTitleProps) {

  // ✅ SAFE VALUES (NO TRIM ERROR)
  const safeTitle = title ?? "";
  const safeHighlight = highlight ?? "";
  const trimmedHighlight = safeHighlight.trim();


  const highlightNotFound =
    trimmedHighlight !== "" &&
    !safeTitle.toLowerCase().includes(trimmedHighlight.toLowerCase());



// 🔧 Warn but continue rendering (fix error)
  if (highlightNotFound) {
    console.warn(`Highlight word "${trimmedHighlight}" not found in title: "${safeTitle}"`);
    // Fallback: render plain title
    return <span className={`font-bold ${className}`}>{safeTitle}</span>;
  }

  // If empty highlight → return normal text
  if (!trimmedHighlight) {
    return <span className={className}>{safeTitle}</span>;
  }


  const parts = safeTitle.split(new RegExp(`(${trimmedHighlight})`, "gi"));



  return (
    <span className={`font-bold ${className}`}>
      {parts.map((part, i) => {
        const isHighlight = part.toLowerCase() === trimmedHighlight.toLowerCase();

   

        return isHighlight ? (
          <span key={i} style={{ color }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </span>
  );
}
