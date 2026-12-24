import type { CSSProperties } from "react";
import type { AgentKind } from "../data";

type Props = {
  kind?: AgentKind;
  colors: [string, string, string];
  size?: number;
  className?: string;
  style?: CSSProperties;
};

const petalAngles = [-90, -18, 54, 126, 198];

export default function AgentGlyph({
  kind = "flower",
  colors,
  size = 24,
  className = "",
  style,
}: Props) {
  const [a, b, c] = colors;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {kind === "flower" && (
        <>
          {petalAngles.map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 12 + Math.cos(rad) * 5.2;
            const cy = 8.3 + Math.sin(rad) * 5.2;
            return (
              <circle
                key={angle}
                cx={cx}
                cy={cy}
                r="3.5"
                fill={i % 2 ? b : a}
                opacity={i > 2 ? 0.82 : 1}
              />
            );
          })}
          <rect x="5.4" y="12.1" width="13.2" height="9" rx="3" fill={c} />
          <rect x="8" y="14.1" width="2.1" height="3" rx="0.6" fill="#202438" />
          <rect x="13.9" y="14.1" width="2.1" height="3" rx="0.6" fill="#202438" />
          <rect x="10.4" y="18.4" width="3.2" height="1" rx="0.5" fill="#202438" opacity=".65" />
        </>
      )}

      {kind === "shield" && (
        <>
          <path
            d="M12 2.2c2.2 1.6 4.7 2.3 7.2 2.5v6.1c0 4.7-2.9 8.2-7.2 10.6-4.3-2.4-7.2-5.9-7.2-10.6V4.7C7.3 4.5 9.8 3.8 12 2.2Z"
            fill={a}
          />
          <path
            d="M12 4.2c1.8 1.2 3.7 1.8 5.7 2v4.6c0 3.8-2.2 6.7-5.7 8.8-3.5-2.1-5.7-5-5.7-8.8V6.2c2-.2 3.9-.8 5.7-2Z"
            fill={b}
            opacity=".43"
          />
          <rect x="8.1" y="8.6" width="2.3" height="3.2" rx=".8" fill="#263047" />
          <rect x="13.6" y="8.6" width="2.3" height="3.2" rx=".8" fill="#263047" />
          <path d="M9.4 14.8h5.2" stroke="#263047" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}

      {kind === "blob" && (
        <>
          <path
            d="M7 4.2c1.1-1.4 3-1.8 4.5-1 1.2.6 1.9 1 3.2.7 1.1-.2 2.4.2 3.3 1.3 1 1.2 1.4 2.4 1.2 3.8-.2 1.5.4 2.5.2 4-.2 1.7-1.3 3.1-2.6 4.2-1.8 1.6-4.4 2.3-6.9 1.9-2.3-.3-4.5-1.7-5.2-3.9-.7-2.4-.1-5 1.1-7.3.3-.6.6-1.2 1.2-1.8Z"
            fill={a}
          />
          <path
            d="M8 5.5c1.2-1 2.7-1.1 4-.5 1.4.7 2.9.5 4.2 1.5 1.2 1 .9 2.5.7 4-.1 1.2-.3 2.7-1.5 3.7-1.4 1.2-3.4 1.4-5.1.8-1.6-.6-3.2-1.9-3.5-3.5-.4-2.2.1-4.8 1.2-6Z"
            fill={b}
            opacity=".55"
          />
          <rect x="8.2" y="9.1" width="2.1" height="3.1" rx=".8" fill="#263241" />
          <rect x="13.5" y="9.1" width="2.1" height="3.1" rx=".8" fill="#263241" />
          <path d="M9.8 15.2c1.4.9 2.9.9 4.3 0" stroke="#263241" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}

      {kind === "capsule" && (
        <>
          <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="8.2" fill={a} />
          <path d="M6.5 6.5c2-1.2 5.2-1.4 7.4-.4 2.1 1 4 2.8 4.1 5.2.1 2-1.1 4.1-2.9 5.1-2.4 1.4-5.6 1-7.3-.8-1.7-1.9-2.6-4.6-1.9-6.9.1-.6.5-1.3.6-2.2Z" fill={b} opacity=".6" />
          <rect x="7.5" y="9.2" width="2.4" height="3.2" rx=".8" fill="#263241" />
          <rect x="14.1" y="9.2" width="2.4" height="3.2" rx=".8" fill="#263241" />
          <path d="M9.7 15.2h4.6" stroke="#263241" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}

      {kind === "egg" && (
        <>
          <path d="M12 2.4c4.7 0 8.4 4.1 8.4 9.5 0 5.8-3.7 9.7-8.4 9.7s-8.4-3.9-8.4-9.7c0-5.4 3.7-9.5 8.4-9.5Z" fill={a} />
          <path d="M12 4.3c3.7 0 6.5 3.2 6.5 7.6 0 4.7-2.8 7.8-6.5 7.8s-6.5-3.1-6.5-7.8c0-4.4 2.8-7.6 6.5-7.6Z" fill={b} opacity=".6" />
          <rect x="8.1" y="9.3" width="2.2" height="3.3" rx=".8" fill="#393220" />
          <rect x="13.6" y="9.3" width="2.2" height="3.3" rx=".8" fill="#393220" />
          <path d="M9.7 15.4c1.5.8 3 .8 4.5 0" stroke="#393220" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}

      {kind === "orb" && (
        <>
          <circle cx="12" cy="11" r="9" fill={a} />
          <circle cx="10.5" cy="8.7" r="5.2" fill={b} opacity=".45" />
          <rect x="7.7" y="9" width="2.2" height="3.3" rx=".8" fill="#263241" />
          <rect x="14.1" y="9" width="2.2" height="3.3" rx=".8" fill="#263241" />
          <path d="M9.4 15.1h5.2" stroke="#263241" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
