"use client";

export default function WhyUsConnector() {
  return (
    <svg
      className="absolute inset-0 z-10 pointer-events-none hidden xl:block"
      viewBox="0 0 1200 650"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id="connectorGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <style>{`
        @keyframes moveDots{
          from{
            stroke-dashoffset:0;
          }
          to{
            stroke-dashoffset:-40;
          }
        }

        .connector{
          animation:moveDots 2s linear infinite;
        }
      `}</style>

      {/* ---------- LEFT TOP ---------- */}

      <path
        className="connector"
        d="M505 245
           C470 235,
             425 220,
             355 220"
        fill="none"
        stroke="url(#connectorGradient)"
        strokeWidth="2.4"
        strokeDasharray="2 10"
        strokeLinecap="round"
        filter="url(#glow)"
        opacity=".75"
      />

      {/* ---------- LEFT BOTTOM ---------- */}

      <path
        className="connector"
        d="M505 405
           C470 420,
             425 440,
             355 440"
        fill="none"
        stroke="url(#connectorGradient)"
        strokeWidth="2.4"
        strokeDasharray="2 10"
        strokeLinecap="round"
        filter="url(#glow)"
        opacity=".75"
      />

      {/* ---------- RIGHT TOP ---------- */}

      <path
        className="connector"
        d="M695 245
           C730 235,
             775 220,
             845 220"
        fill="none"
        stroke="url(#connectorGradient)"
        strokeWidth="2.4"
        strokeDasharray="2 10"
        strokeLinecap="round"
        filter="url(#glow)"
        opacity=".75"
      />

      {/* ---------- RIGHT BOTTOM ---------- */}

      <path
        className="connector"
        d="M695 405
           C730 420,
             775 440,
             845 440"
        fill="none"
        stroke="url(#connectorGradient)"
        strokeWidth="2.4"
        strokeDasharray="2 10"
        strokeLinecap="round"
        filter="url(#glow)"
        opacity=".75"
      />

      {/* Small glowing dots near video */}

      <circle cx="600" cy="245" r="3" fill="#3B82F6" opacity=".75">
        <animate
          attributeName="r"
          values="3;5;3"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="600" cy="405" r="3" fill="#3B82F6" opacity=".75">
        <animate
          attributeName="r"
          values="3;5;3"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}
