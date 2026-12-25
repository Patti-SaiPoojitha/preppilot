export type PoojaMood = "idle" | "speaking" | "listening" | "thinking";

/** Original illustration of the interviewer, Pooja AI. */
export default function Pooja({ mood = "idle" }: { mood?: PoojaMood }) {
  return (
    <svg className={`pooja ${mood}`} viewBox="0 0 320 320" role="img" aria-label="Pooja AI, your interviewer">
      <circle cx="160" cy="165" r="140" fill="#ffc857" />
      <circle cx="160" cy="165" r="112" fill="#ffd985" />
      {/* hair behind */}
      <path d="M84 150c0-62 32-102 78-102s76 40 76 102c0 45 12 66 20 80-22 14-50 12-66 2l-70 1c-18 12-46 10-62-4 14-18 24-40 24-79z" fill="#2b1b3d" />
      {/* blazer and top */}
      <path d="M58 320c4-54 34-78 72-86h60c38 8 68 32 72 86z" fill="#6c3bf4" />
      <path d="M130 234l30 62 30-62z" fill="#fff" />
      <path d="M140 198h40v40c-10 14-30 14-40 0z" fill="#b97a56" />
      <path d="M130 234l30 62-38-30zm60 0-30 62 38-30z" fill="#5327cf" />
      {/* face */}
      <ellipse cx="160" cy="147" rx="55" ry="66" fill="#cf9068" />
      <path d="M104 140c-2-50 24-76 58-76 36 0 58 30 55 76-20-8-36-26-42-46-14 24-40 40-71 46z" fill="#2b1b3d" />
      <g className="eyes" fill="#231942">
        <ellipse cx="139" cy="148" rx="6" ry="7" />
        <ellipse cx="181" cy="148" rx="6" ry="7" />
      </g>
      <g stroke="#231942" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M128 133q11-7 22-1M170 132q11-6 22 1" />
        <path d="M160 156q-4 14 3 16" strokeWidth="3" stroke="#a8694a" />
      </g>
      <circle cx="160" cy="122" r="4" fill="#c2185b" />
      <circle cx="129" cy="170" r="9" fill="#ff5d8f" opacity=".3" />
      <circle cx="191" cy="170" r="9" fill="#ff5d8f" opacity=".3" />
      <path className="smile" d="M142 185q18 15 36 0" stroke="#8d2f4c" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse className="mouth" cx="160" cy="189" rx="13" ry="8" fill="#8d2f4c" />
      {/* earrings */}
      <g fill="#ffc857" stroke="#e39b12" strokeWidth="2">
        <circle cx="104" cy="170" r="6" />
        <circle cx="216" cy="170" r="6" />
      </g>
      {/* headset */}
      <path d="M103 146c-4-56 26-90 57-90s61 34 57 90" fill="none" stroke="#12b886" strokeWidth="7" />
      <rect x="94" y="132" width="17" height="32" rx="8" fill="#12b886" />
      <rect x="209" y="132" width="17" height="32" rx="8" fill="#12b886" />
      <path d="M215 162q-4 34-37 33" fill="none" stroke="#12b886" strokeWidth="4" />
      <circle cx="177" cy="195" r="6" fill="#12b886" />
    </svg>
  );
}

export function Wave({ active }: { active: boolean }) {
  return (
    <span className={`wave ${active ? "on" : ""}`} aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} style={{ animationDelay: `${(i % 6) * 0.11}s` }} />
      ))}
    </span>
  );
}
