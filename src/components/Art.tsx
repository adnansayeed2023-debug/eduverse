import type { CategoryId, Instructor } from "@/lib/data";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const palettes: Record<CategoryId, [string, string, string, string]> = {
  "web-development": ["#064e3b", "#059669", "#34d399", "#e8c26a"],
  "artificial-intelligence": ["#0c4a6e", "#0e7490", "#67e8f9", "#e8c26a"],
  "graphic-design": ["#831843", "#db2777", "#f9a8d4", "#fde68a"],
  "digital-marketing": ["#7c2d12", "#ea580c", "#fdba74", "#fef3c7"],
  "business-management": ["#312e81", "#4f46e5", "#a5b4fc", "#e8c26a"],
  "arabic-language": ["#78350f", "#b45309", "#fcd34d", "#ecfdf5"],
  "islamic-studies": ["#022c22", "#047857", "#6ee7b7", "#e8c26a"],
};

export function CourseArt({ category, seed, className = "" }: { category: CategoryId; seed: string; className?: string }) {
  const [dark, mid, light, gold] = palettes[category];
  const h = hash(seed);
  const flip = h % 2 === 0;
  const id = `g${h}`;
  return (
    <svg viewBox="0 0 400 250" className={className} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-bg`} x1={flip ? "0" : "1"} y1="0" x2={flip ? "1" : "0"} y2="1">
          <stop offset="0" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={light} stopOpacity="0.55" />
          <stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-bg)`} />
      <circle cx={flip ? 320 : 80} cy={60 + (h % 40)} r="120" fill={`url(#${id}-glow)`} />
      {/* floating decorations */}
      <g opacity="0.9">
        <circle cx={40 + (h % 60)} cy="200" r="10" fill={gold}>
          <animate attributeName="cy" values="200;188;200" dur="4s" repeatCount="indefinite" />
        </circle>
        <rect x={330 - (h % 50)} y="190" width="18" height="18" rx="4" fill={light} opacity="0.8" transform={`rotate(20 ${339 - (h % 50)} 199)`}>
          <animateTransform attributeName="transform" type="rotate" from={`0 ${339 - (h % 50)} 199`} to={`360 ${339 - (h % 50)} 199`} dur="12s" repeatCount="indefinite" />
        </rect>
        <path d={`M ${flip ? 60 : 330} 40 l 6 12 l 13 2 l -9 9 l 2 13 l -12 -6 l -12 6 l 2 -13 l -9 -9 l 13 -2 z`} fill={gold}>
          <animateTransform attributeName="transform" type="scale" values="1;1.08;1" dur="3s" repeatCount="indefinite" additive="sum" />
        </path>
        <circle cx={flip ? 360 : 30} cy="120" r="5" fill="#fff" opacity="0.6" />
        <circle cx={flip ? 30 : 370} cy="90" r="3" fill="#fff" opacity="0.5" />
      </g>
      <g transform="translate(200 128)">{scene(category, { dark, mid, light, gold }, h)}</g>
    </svg>
  );
}

function scene(cat: CategoryId, c: { dark: string; mid: string; light: string; gold: string }, h: number) {
  switch (cat) {
    case "web-development":
      return (
        <g>
          <rect x="-110" y="-72" width="220" height="140" rx="14" fill="#fff" />
          <rect x="-110" y="-72" width="220" height="26" rx="14" fill={c.light} />
          <rect x="-110" y="-56" width="220" height="10" fill={c.light} />
          <circle cx="-94" cy="-59" r="5" fill="#f87171" />
          <circle cx="-78" cy="-59" r="5" fill="#fbbf24" />
          <circle cx="-62" cy="-59" r="5" fill="#34d399" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-92 + (i % 2) * 18} y={-34 + i * 18} width={[90, 120, 70, 110, 60][(i + h) % 5]} height="9" rx="4.5" fill={i % 2 ? c.gold : c.mid} opacity={i % 2 ? 0.9 : 0.75}>
              <animate attributeName="width" values={`10;${[90, 120, 70, 110, 60][(i + h) % 5]}`} dur="1.6s" begin={`${i * 0.25}s`} fill="freeze" />
            </rect>
          ))}
          <text x="58" y="44" fontFamily="monospace" fontWeight="700" fontSize="34" fill={c.dark}>&lt;/&gt;</text>
          <rect x="70" y="-20" width="4" height="16" fill={c.dark}>
            <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
          </rect>
        </g>
      );
    case "artificial-intelligence":
      return (
        <g>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="3s" repeatCount="indefinite" />
            <line x1="0" y1="-78" x2="0" y2="-58" stroke="#fff" strokeWidth="4" />
            <circle cx="0" cy="-82" r="8" fill={c.gold}>
              <animate attributeName="r" values="7;10;7" dur="1.4s" repeatCount="indefinite" />
            </circle>
            <rect x="-62" y="-58" width="124" height="96" rx="28" fill="#fff" />
            <rect x="-48" y="-40" width="96" height="52" rx="18" fill={c.dark} />
            <circle cx="-20" cy="-14" r="10" fill={c.light}>
              <animate attributeName="r" values="10;2;10" dur="4s" keyTimes="0;0.05;0.1" repeatCount="indefinite" />
            </circle>
            <circle cx="20" cy="-14" r="10" fill={c.light}>
              <animate attributeName="r" values="10;2;10" dur="4s" keyTimes="0;0.05;0.1" repeatCount="indefinite" />
            </circle>
            <path d="M -16 22 Q 0 32 16 22" stroke={c.mid} strokeWidth="5" fill="none" strokeLinecap="round" />
            <rect x="-74" y="-22" width="12" height="30" rx="6" fill={c.gold} />
            <rect x="62" y="-22" width="12" height="30" rx="6" fill={c.gold} />
          </g>
          {[[-130, -40], [-120, 40], [125, -50], [130, 30]].map(([x, y], i) => (
            <g key={i}>
              <line x1={x} y1={y} x2={x > 0 ? 74 : -74} y2="-7" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" values="16;0" dur="1s" repeatCount="indefinite" />
              </line>
              <circle cx={x} cy={y} r="9" fill={i % 2 ? c.gold : c.light} />
            </g>
          ))}
        </g>
      );
    case "graphic-design":
      return (
        <g>
          <path d="M -40 -70 C 30 -80 90 -40 80 10 C 72 50 40 40 30 60 C 20 80 -60 80 -90 30 C -115 -15 -90 -64 -40 -70 Z" fill="#fff" />
          {[["#f43f5e", -50, -36], ["#f59e0b", -10, -48], ["#10b981", 30, -30], ["#6366f1", 44, 8], ["#06b6d4", -64, 6]].map(([col, x, y], i) => (
            <circle key={i} cx={x as number} cy={y as number} r="13" fill={col as string}>
              <animate attributeName="r" values="12;15;12" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          ))}
          <circle cx="-14" cy="34" r="14" fill={c.light} />
          <g transform="rotate(35 90 -20)">
            <animateTransform attributeName="transform" type="rotate" values="30 90 -20;42 90 -20;30 90 -20" dur="2.5s" repeatCount="indefinite" />
            <rect x="84" y="-90" width="12" height="90" rx="6" fill={c.gold} />
            <path d="M 84 0 h 12 l -2 20 q -4 10 -8 0 z" fill={c.dark} />
          </g>
        </g>
      );
    case "digital-marketing":
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={20 + i * 26} y={40 - (i + 1) * 22} width="18" height={(i + 1) * 22} rx="5" fill={i === 3 ? c.gold : "#fff"} opacity={i === 3 ? 1 : 0.85}>
              <animate attributeName="height" values={`0;${(i + 1) * 22}`} dur="1.2s" begin={`${i * 0.2}s`} fill="freeze" />
              <animate attributeName="y" values={`40;${40 - (i + 1) * 22}`} dur="1.2s" begin={`${i * 0.2}s`} fill="freeze" />
            </rect>
          ))}
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-4 -60 0;4 -60 0;-4 -60 0" dur="1.8s" repeatCount="indefinite" />
            <path d="M -110 -16 L -50 -46 L -50 42 L -110 12 Z" fill="#fff" />
            <rect x="-126" y="-18" width="20" height="32" rx="6" fill={c.gold} />
            <rect x="-104" y="12" width="14" height="30" rx="6" fill={c.light} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${-38 + i * 12} ${-30 - i * 6} q ${14 + i * 4} ${30 + i * 6} 0 ${60 + i * 12}`} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round">
                <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </path>
            ))}
          </g>
          <path d="M 18 30 L 50 2 L 72 16 L 118 -40" stroke={c.dark} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "business-management":
      return (
        <g>
          <rect x="-100" y="-74" width="200" height="130" rx="14" fill="#fff" />
          <circle cx="-48" cy="-12" r="36" fill={c.light} />
          <path d="M -48 -12 L -48 -48 A 36 36 0 0 1 -14 -2 Z" fill={c.gold}>
            <animateTransform attributeName="transform" type="rotate" values="0 -48 -12;360 -48 -12" dur="10s" repeatCount="indefinite" />
          </path>
          {[0, 1, 2].map((i) => (
            <rect key={i} x="10" y={-48 + i * 22} width={[70, 50, 60][i]} height="10" rx="5" fill={i === 0 ? c.mid : c.light} />
          ))}
          <path d="M -80 44 L -40 30 L 0 38 L 40 10 L 80 -2" stroke={c.mid} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="200" strokeDashoffset="200">
            <animate attributeName="stroke-dashoffset" values="200;0" dur="1.8s" fill="freeze" />
          </path>
          <g transform="translate(96 46)">
            <animateTransform attributeName="transform" type="translate" values="96 46;96 38;96 46" dur="2.4s" repeatCount="indefinite" />
            <rect x="-26" y="-10" width="52" height="38" rx="8" fill={c.gold} />
            <rect x="-10" y="-20" width="20" height="12" rx="4" fill="none" stroke={c.gold} strokeWidth="5" />
          </g>
        </g>
      );
    case "arabic-language": {
      const letters = ["ع", "ب", "م", "ك", "س"];
      return (
        <g>
          <rect x="-70" y="-74" width="140" height="140" rx="30" fill="#fff" />
          <text x="0" y="40" textAnchor="middle" fontSize="120" fontWeight="700" fill={c.mid} fontFamily="'Noto Naskh Arabic','Amiri','Geeza Pro',serif">
            {letters[h % letters.length]}
          </text>
          {[[-120, -40, "أ"], [118, -50, "ت"], [-118, 50, "ن"], [120, 44, "ر"]].map(([x, y, l], i) => (
            <g key={i}>
              <animateTransform attributeName="transform" type="translate" values={`0 0;0 ${i % 2 ? -8 : 8};0 0`} dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" />
              <rect x={(x as number) - 22} y={(y as number) - 22} width="44" height="44" rx="12" fill={i % 2 ? c.gold : c.light} />
              <text x={x as number} y={(y as number) + 12} textAnchor="middle" fontSize="30" fontWeight="700" fill={c.dark} fontFamily="'Noto Naskh Arabic','Amiri',serif">{l as string}</text>
            </g>
          ))}
        </g>
      );
    }
    case "islamic-studies":
      return (
        <g>
          <g opacity="0.25">
            {[0, 45].map((r) => (
              <rect key={r} x="-90" y="-90" width="180" height="180" fill="none" stroke={c.gold} strokeWidth="2" transform={`rotate(${r})`}>
                <animateTransform attributeName="transform" type="rotate" values={`${r};${r + 360}`} dur="40s" repeatCount="indefinite" />
              </rect>
            ))}
          </g>
          <circle cx="-30" cy="-20" r="54" fill={c.gold} />
          <circle cx="-8" cy="-34" r="50" fill={c.mid} />
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-5 70 -70;5 70 -70;-5 70 -70" dur="3s" repeatCount="indefinite" />
            <line x1="70" y1="-90" x2="70" y2="-60" stroke="#fff" strokeWidth="3" />
            <path d="M 52 -60 h 36 l 8 16 v 44 l -8 16 h -36 l -8 -16 v -44 z" fill="#fff" />
            <rect x="58" y="-40" width="24" height="40" rx="10" fill={c.gold}>
              <animate attributeName="opacity" values="0.7;1;0.7" dur="1.6s" repeatCount="indefinite" />
            </rect>
          </g>
          {[[-110, 40], [40, 60], [-60, 70]].map(([x, y], i) => (
            <path key={i} d={`M ${x} ${y - 9} l 3 6 l 6 1 l -4.5 4.5 l 1 6 l -5.5 -3 l -5.5 3 l 1 -6 l -4.5 -4.5 l 6 -1 z`} fill="#fff">
              <animate attributeName="opacity" values="0.3;1;0.3" dur={`${1.5 + i * 0.5}s`} repeatCount="indefinite" />
            </path>
          ))}
        </g>
      );
  }
}

export function Avatar({ person, size = 56, className = "" }: { person: Pick<Instructor, "skin" | "hair" | "hairStyle" | "shirt" | "glasses" | "beard" | "name">; size?: number; className?: string }) {
  const { skin, hair, hairStyle, shirt, glasses, beard } = person;
  const bg = shirt + "22";
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={`shrink-0 rounded-full ${className}`} role="img" aria-label={person.name}>
      <circle cx="50" cy="50" r="50" fill={bg} />
      <circle cx="50" cy="50" r="50" fill="#fff" opacity="0.35" />
      {hairStyle === "long" && <path d="M 24 46 Q 22 86 34 92 L 66 92 Q 78 86 76 46 Z" fill={hair} />}
      <path d="M 14 100 Q 16 72 50 70 Q 84 72 86 100 Z" fill={shirt} />
      <rect x="43" y="58" width="14" height="14" rx="6" fill={skin} />
      {hairStyle === "wrap" ? (
        <>
          <path d="M 24 50 Q 22 18 50 16 Q 78 18 76 50 Q 78 74 62 80 L 38 80 Q 22 74 24 50 Z" fill={shirt} />
          <path d="M 24 50 Q 22 18 50 16 Q 78 18 76 50" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
          <ellipse cx="50" cy="48" rx="18" ry="21" fill={skin} />
        </>
      ) : (
        <ellipse cx="50" cy="46" rx="19" ry="22" fill={skin} />
      )}
      {hairStyle === "short" && <path d="M 30 42 Q 30 20 50 20 Q 72 20 70 42 Q 64 30 50 30 Q 38 30 30 42 Z" fill={hair} />}
      {hairStyle === "curly" && <g fill={hair}>{[30, 38, 46, 54, 62, 70].map((x, i) => <circle key={i} cx={x} cy={i % 2 ? 26 : 30} r="8" />)}</g>}
      {hairStyle === "long" && <path d="M 30 44 Q 28 20 50 20 Q 72 20 70 44 Q 62 28 44 32 Q 36 36 30 44 Z" fill={hair} />}
      {hairStyle === "bun" && (
        <>
          <circle cx="50" cy="18" r="9" fill={hair} />
          <path d="M 31 42 Q 30 22 50 22 Q 70 22 69 42 Q 62 30 50 30 Q 38 30 31 42 Z" fill={hair} />
        </>
      )}
      <circle cx="42" cy="47" r="2.6" fill="#1f2937" />
      <circle cx="58" cy="47" r="2.6" fill="#1f2937" />
      <path d="M 43 57 Q 50 62 57 57" stroke="#7c2d12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="37" cy="54" r="3" fill="#f472b6" opacity="0.25" />
      <circle cx="63" cy="54" r="3" fill="#f472b6" opacity="0.25" />
      {beard && <path d="M 32 50 Q 34 70 50 70 Q 66 70 68 50 Q 64 62 50 63 Q 36 62 32 50 Z" fill={hair} opacity="0.9" />}
      {glasses && (
        <g fill="none" stroke="#111827" strokeWidth="1.8">
          <circle cx="42" cy="47" r="6" />
          <circle cx="58" cy="47" r="6" />
          <path d="M 48 47 h 4" />
        </g>
      )}
    </svg>
  );
}

export function Mascot({ className = "", mood = "happy" }: { className?: string; mood?: "happy" | "wave" }) {
  return (
    <svg viewBox="0 0 160 170" className={className} role="img" aria-label="Ollie the owl, EDUVERSE mascot">
      <ellipse cx="80" cy="162" rx="44" ry="6" fill="#000" opacity="0.08" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.6s" repeatCount="indefinite" />
        <path d="M 30 70 Q 30 30 80 30 Q 130 30 130 70 L 130 120 Q 130 158 80 158 Q 30 158 30 120 Z" fill="#059669" />
        <path d="M 50 110 Q 80 160 110 110 Q 110 150 80 152 Q 50 150 50 110 Z" fill="#a7f3d0" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${64 + i * 10} ${120 + (i % 2) * 8} q 5 6 10 0`} stroke="#059669" strokeWidth="2.5" fill="none" />
        ))}
        <path d="M 30 80 Q 10 100 26 128 Q 34 110 36 96 Z" fill="#047857">
          {mood === "wave" && <animateTransform attributeName="transform" type="rotate" values="0 32 84;-22 32 84;0 32 84" dur="0.9s" repeatCount="indefinite" />}
        </path>
        <path d="M 130 80 Q 150 100 134 128 Q 126 110 124 96 Z" fill="#047857" />
        <circle cx="60" cy="74" r="22" fill="#fff" />
        <circle cx="100" cy="74" r="22" fill="#fff" />
        <g>
          <circle cx="62" cy="76" r="10" fill="#0b1f19" />
          <circle cx="98" cy="76" r="10" fill="#0b1f19" />
          <circle cx="65" cy="72" r="3.5" fill="#fff" />
          <circle cx="101" cy="72" r="3.5" fill="#fff" />
          <animateTransform attributeName="transform" type="scale" values="1 1;1 0.1;1 1" keyTimes="0;0.5;1" dur="0.25s" begin="2s;blink.end+3s" id="blink" additive="sum" />
        </g>
        <path d="M 74 92 L 86 92 L 80 104 Z" fill="#d4a940" />
        <circle cx="44" cy="96" r="6" fill="#f472b6" opacity="0.35" />
        <circle cx="116" cy="96" r="6" fill="#f472b6" opacity="0.35" />
        {/* graduation cap */}
        <g transform="rotate(-8 80 30)">
          <path d="M 30 30 L 80 10 L 130 30 L 80 50 Z" fill="#0b1f19" />
          <rect x="58" y="34" width="44" height="14" rx="4" fill="#0b1f19" />
          <line x1="122" y1="32" x2="124" y2="58" stroke="#d4a940" strokeWidth="3" />
          <circle cx="124" cy="60" r="5" fill="#d4a940">
            <animateTransform attributeName="transform" type="rotate" values="-10 124 32;10 124 32;-10 124 32" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#10b981" />
            <stop offset="1" stopColor="#065f46" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#logo-g)" />
        <path d="M 8 16 L 20 10 L 32 16 L 20 22 Z" fill="#fff" />
        <path d="M 13 19 v 7 q 7 5 14 0 v -7 l -7 3.5 z" fill="#fff" opacity="0.85" />
        <circle cx="31" cy="27" r="4" fill="#e8c26a" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">
        EDU<span className="text-brand-600">VERSE</span>
      </span>
    </span>
  );
}
