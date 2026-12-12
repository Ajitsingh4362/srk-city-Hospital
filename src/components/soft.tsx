/** Slow-drifting pastel light behind a section. */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="aurora-a absolute -left-[10%] -top-[20%] size-[46rem] rounded-full bg-[#cde9e3] opacity-70 blur-[110px]" />
      <div className="aurora-b absolute right-[-10%] top-[10%] size-[38rem] rounded-full bg-[#fde4dc] opacity-70 blur-[110px]" />
      <div className="aurora-c absolute bottom-[-25%] left-[30%] size-[34rem] rounded-full bg-[#e3eefc] opacity-60 blur-[110px]" />
      {/* Floating specks of light */}
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="speck absolute rounded-full bg-white"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            width: `${4 + (i % 4) * 2}px`,
            height: `${4 + (i % 4) * 2}px`,
            animationDelay: `${-i * 1.7}s`,
            animationDuration: `${14 + (i % 5) * 3}s`,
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
      <path
        fill={fill}
        d="M0 60 C 180 20, 360 20, 540 48 S 900 90, 1080 58 S 1320 18, 1440 40 V90 H0 Z"
      />
    </svg>
  );
}
