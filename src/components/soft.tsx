/**
 * Slow-drifting pastel light behind a section. Drawn with radial gradients rather than
 * CSS blur filters, which are expensive to animate on phones.
 */
const tones = {
  soft: ["rgba(205,233,227,0.9)", "rgba(253,228,220,0.9)", "rgba(227,238,252,0.8)"],
  sunrise: ["rgba(150,225,205,0.75)", "rgba(255,186,160,0.7)", "rgba(255,221,140,0.55)"],
};
const glow = (c: string) => `radial-gradient(closest-side, ${c}, transparent)`;

export function Aurora({ className = "", specks = 0, tone = "soft" }: { className?: string; specks?: number; tone?: keyof typeof tones }) {
  const [a, b, c] = tones[tone];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="aurora-a absolute -left-[15%] -top-[30%] size-[60rem] rounded-full" style={{ background: glow(a) }} />
      <div className="aurora-b absolute right-[-20%] top-[0%] size-[52rem] rounded-full" style={{ background: glow(b) }} />
      <div className="aurora-c absolute bottom-[-35%] left-[25%] size-[46rem] rounded-full" style={{ background: glow(c) }} />
      {Array.from({ length: specks }, (_, i) => (
        <span
          key={i}
          className="speck absolute rounded-full bg-white"
          style={{
            left: `${(i * 37 + 8) % 100}%`,
            top: `${(i * 53 + 20) % 100}%`,
            width: `${5 + (i % 3) * 2}px`,
            height: `${5 + (i % 3) * 2}px`,
            animationDelay: `${-i * 2.3}s`,
            animationDuration: `${15 + (i % 4) * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Gentle wave that joins two sections of different colour. */
export function Wave({ fill, flip, className = "" }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`block h-[50px] w-full sm:h-[90px] ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden
    >
      <path fill={fill} d="M0 60 C 180 20, 360 20, 540 48 S 900 90, 1080 58 S 1320 18, 1440 40 V90 H0 Z" />
    </svg>
  );
}
