import { cn } from "@/lib/utils";

interface RetroGridProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  angle?: number;
  cellSize?: number;
  opacity?: number;
  lightLineColor?: string;
  darkLineColor?: string;
  /**
   * Animation speed in seconds
   * @default 50
   */
  speed?: number;
}

export function RetroGrid({
  className,
  angle = 65,
  cellSize = 60,
  opacity = 0.5,
  lightLineColor = "gray",
  darkLineColor = "gray",
  speed = 50,
  ...props
}: RetroGridProps) {
  const gridStyles = {
    "--grid-angle": `${angle}deg`,
    "--cell-size": `${cellSize}px`,
    "--opacity": opacity,
    "--light-line": lightLineColor,
    "--dark-line": darkLineColor,
    "--animation-speed": `${speed}s`,
  } as React.CSSProperties;

  return (
    <div
      {...props}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden [perspective:200px]",
        `opacity-[var(--opacity)]`,
        className
      )}
      style={gridStyles}
    >
      {/* Rotated Grid Layer */}
      <div className="absolute inset-0 [transform:rotateX(var(--grid-angle))]">
        <div
          className={cn(
            "animate-grid",
            "[background-image:linear-gradient(to_right,var(--light-line)_1px,transparent_0),linear-gradient(to_bottom,var(--light-line)_1px,transparent_0)]",
            "[background-repeat:repeat]",
            "[background-size:var(--cell-size)_var(--cell-size)]",
            "[width:200%]",
            "[height:200%]",
            "[transform-origin:0_0]",
            "dark:[background-image:linear-gradient(to_right,var(--dark-line)_1px,transparent_0),linear-gradient(to_bottom,var(--dark-line)_1px,transparent_0)]"
          )}
          style={{
            animation: "moveGrid var(--animation-speed) linear infinite",
          }}
        />
      </div>

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-100 to-transparent " />

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes moveGrid {
          0% {
            background-position: 0 0, 0 0;
          }
          100% {
            background-position: var(--cell-size) var(--cell-size),
              var(--cell-size) var(--cell-size);
          }
        }
      `}</style>
    </div>
  );
}
