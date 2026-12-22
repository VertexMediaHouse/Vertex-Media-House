import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOLIDAY, holidayEndsAt, offPct } from "@/lib/holiday";

/* ---------- Snow ----------
   Flake positions come from a fixed formula, never Math.random, so the server and the
   browser render the same thing and hydration stays quiet. */
const FLAKES = Array.from({ length: 48 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 4),
  delay: (i % 11) * 0.8,
  duration: 9 + (i % 7),
  drift: ((i % 5) - 2) * 18,
  opacity: 0.3 + (i % 4) * 0.2,
}));

/**
 * Falling snow. `fixed` keeps it over the whole page while you scroll; `onDark` makes the
 * flakes white, which is only readable on a dark background — the white page below needs blue.
 */
export function Snowfall({ fixed = true, onDark = false }: { fixed?: boolean; onDark?: boolean }) {
  const still = useReducedMotion();
  if (still) return null;
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none inset-0 overflow-hidden",
        fixed ? "fixed z-30" : "absolute z-10",
      )}
    >
      {FLAKES.map((f, i) => (
        <motion.span
          key={i}
          className={cn(
            "absolute top-0 rounded-full",
            onDark ? "bg-white" : "bg-sky-300 dark:bg-white",
          )}
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.opacity }}
          animate={{ y: fixed ? ["-5vh", "105vh"] : ["-10%", "110%"], x: [0, f.drift, 0] }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "linear",
            x: { duration: f.duration / 2, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Gold bells and holly for the top corners ---------- */
function Bells({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 190 150"
      className={cn(className, flip && "-scale-x-100")}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="bellGold" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#f8e7b5" />
          <stop offset="45%" stopColor="#e2b857" />
          <stop offset="100%" stopColor="#a87a1e" />
        </linearGradient>
      </defs>

      {/* holly behind the bells */}
      <g>
        <path d="M18 34 C34 16 64 16 80 34 C64 52 34 52 18 34 Z" fill="#1f7a4d" />
        <path d="M48 34 L80 34" stroke="#17603c" strokeWidth="2" />
        <path d="M58 8 C76 0 100 10 104 30 C84 38 62 28 58 8 Z" fill="#2a9a63" />
        <path d="M96 52 C112 36 140 38 150 56 C132 70 106 68 96 52 Z" fill="#1f7a4d" />
        <circle cx="92" cy="40" r="7" fill="#d12b2b" />
        <circle cx="106" cy="46" r="6" fill="#b51f24" />
        <circle cx="99" cy="53" r="5" fill="#e04141" />
      </g>

      {/* two bells, hung on ribbons */}
      {[
        { x: 38, y: 40, s: 1 },
        { x: 104, y: 60, s: 0.82 },
      ].map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
          <path d="M26 2 L26 12" stroke="#a87a1e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="14" r="5" fill="none" stroke="url(#bellGold)" strokeWidth="3" />
          <path
            d="M26 20 C12 20 6 34 4 50 C3 60 -1 68 -5 74 L57 74 C53 68 49 60 48 50 C46 34 40 20 26 20 Z"
            fill="url(#bellGold)"
          />
          <rect x="-7" y="72" width="66" height="10" rx="5" fill="url(#bellGold)" />
          <circle cx="26" cy="88" r="7" fill="#c8992e" />
          <path
            d="M18 28 C12 36 10 48 10 58"
            stroke="#fbf1d2"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Snow-covered pine ---------- */
function Pine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} fill="none" aria-hidden>
      <rect x="35" y="96" width="10" height="20" fill="#ffffff" />
      <path d="M40 4 L60 40 L20 40 Z" fill="#ffffff" />
      <path d="M40 28 L66 70 L14 70 Z" fill="#ffffff" />
      <path d="M40 54 L74 104 L6 104 Z" fill="#ffffff" />
    </svg>
  );
}

/* ---------- Santa coming out of the chimney, with presents in the snow ---------- */
function SantaChimney({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 230" className={className} fill="none" aria-hidden>
      {/* presents, left */}
      <g>
        <rect x="14" y="166" width="54" height="48" rx="4" fill="#2e8b7a" />
        <rect x="36" y="166" width="10" height="48" fill="#f3d27a" />
        <rect x="14" y="182" width="54" height="9" fill="#f3d27a" />
        <path
          d="M41 166 C32 156 20 158 24 166 M41 166 C50 156 62 158 58 166"
          stroke="#f3d27a"
          strokeWidth="5"
          fill="none"
        />
      </g>
      <g>
        <rect x="62" y="186" width="42" height="28" rx="4" fill="#3b74b8" />
        <rect x="79" y="186" width="8" height="28" fill="#ffffff" />
        <rect x="62" y="196" width="42" height="7" fill="#ffffff" />
      </g>

      {/* presents, right */}
      <g>
        <rect x="246" y="174" width="50" height="40" rx="4" fill="#e05a4f" />
        <rect x="266" y="174" width="9" height="40" fill="#f3d27a" />
        <rect x="246" y="188" width="50" height="8" fill="#f3d27a" />
        <path
          d="M270 174 C261 164 249 166 253 174 M270 174 C279 164 291 166 287 174"
          stroke="#f3d27a"
          strokeWidth="5"
          fill="none"
        />
      </g>
      {/* santa's sack */}
      <path
        d="M292 214 C282 206 284 188 298 182 C312 176 326 186 324 200 C323 209 316 214 310 214 Z"
        fill="#b51f24"
      />

      {/* chimney */}
      <rect x="112" y="118" width="116" height="96" rx="3" fill="#8a4b3a" />
      <g stroke="#6e3a2c" strokeWidth="3">
        <path d="M112 146 H228 M112 174 H228 M112 202 H228" />
        <path d="M150 118 V146 M190 146 V174 M150 174 V202 M190 202 V214" />
      </g>
      {/* snow on the chimney lip */}
      <path
        d="M104 128 C104 118 116 112 130 114 C146 100 196 100 212 114 C226 112 238 118 238 128 Z"
        fill="#ffffff"
      />

      {/* santa */}
      <g>
        {/* arms up */}
        <path d="M130 120 L106 86" stroke="#d12b2b" strokeWidth="18" strokeLinecap="round" />
        <path d="M210 120 L234 86" stroke="#d12b2b" strokeWidth="18" strokeLinecap="round" />
        <circle cx="103" cy="82" r="11" fill="#ffffff" />
        <circle cx="237" cy="82" r="11" fill="#ffffff" />
        {/* body */}
        <path d="M126 122 C132 96 208 96 214 122 Z" fill="#d12b2b" />
        <rect x="124" y="112" width="92" height="14" rx="4" fill="#2b2b2b" />
        <rect x="160" y="110" width="20" height="18" rx="3" fill="#e2b857" />
        {/* beard and face */}
        <path d="M140 76 C140 112 200 112 200 76 Z" fill="#ffffff" />
        <circle cx="170" cy="62" r="25" fill="#f1c9a5" />
        <path d="M145 66 C152 84 188 84 195 66 C188 58 152 58 145 66 Z" fill="#ffffff" />
        <circle cx="160" cy="54" r="3.5" fill="#2b2b2b" />
        <circle cx="180" cy="54" r="3.5" fill="#2b2b2b" />
        <circle cx="170" cy="66" r="5" fill="#e8a08a" />
        {/* hat */}
        <path d="M142 42 C148 16 196 12 206 34 L210 44 Z" fill="#d12b2b" />
        <rect x="138" y="38" width="74" height="13" rx="6.5" fill="#ffffff" />
        <circle cx="212" cy="26" r="11" fill="#ffffff" />
      </g>
    </svg>
  );
}

/* ---------- Countdown ---------- */
const PARTS = [
  { key: "days", label: "days" },
  { key: "hours", label: "hrs" },
  { key: "mins", label: "min" },
  { key: "secs", label: "sec" },
] as const;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    mins: Math.floor((s % 3600) / 60),
    secs: s % 60,
  };
}

function Countdown() {
  // Starts as null so the server and the first client render agree; the clock starts after mount.
  const [left, setLeft] = React.useState<ReturnType<typeof split> | null>(null);
  React.useEffect(() => {
    const tick = () => setLeft(split(holidayEndsAt.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-stretch justify-center gap-2 sm:gap-3">
      {PARTS.map((p) => (
        <div
          key={p.key}
          className="min-w-[64px] rounded-2xl border border-[#f3d27a]/30 bg-black/25 px-3 py-2.5 backdrop-blur-sm sm:min-w-[80px] sm:px-4 sm:py-3"
        >
          <span className="block text-2xl font-bold tabular-nums text-[#f8e7b5] sm:text-3xl">
            {left ? String(left[p.key]).padStart(2, "0") : "--"}
          </span>
          <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">
            {p.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- The hero ---------- */
export function ChristmasHero() {
  if (!HOLIDAY.on) return null;
  return (
    <section className="relative isolate w-full overflow-hidden bg-[radial-gradient(120%_120%_at_50%_30%,#a3131f_0%,#7d0f1a_45%,#4e0810_100%)]">
      <Snowfall fixed={false} onDark />

      {/* bells in both top corners */}
      <Bells className="pointer-events-none absolute -left-4 -top-3 w-32 sm:left-0 sm:top-0 sm:w-44 lg:w-56" />
      <Bells
        flip
        className="pointer-events-none absolute -right-4 -top-3 w-32 sm:right-0 sm:top-0 sm:w-44 lg:w-56"
      />

      <div className="relative z-20 mx-auto flex min-h-[86vh] max-w-4xl flex-col items-center justify-start px-4 pb-[34vh] pt-28 text-center sm:px-6 sm:pt-32 md:pb-[30vh]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold uppercase tracking-[0.35em] text-[#f3d27a] sm:text-base"
        >
          {offPct}% off every plan
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 font-serif text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="block bg-gradient-to-b from-[#fbf1d2] via-[#e2b857] to-[#a87a1e] bg-clip-text text-transparent drop-shadow-[0_3px_0_rgba(0,0,0,0.25)]">
            Christmas
          </span>
          <span className="mt-1 block bg-gradient-to-b from-[#fbf1d2] via-[#e2b857] to-[#a87a1e] bg-clip-text text-transparent drop-shadow-[0_3px_0_rgba(0,0,0,0.25)]">
            Sale
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-white/75 md:text-lg"
        >
          Every plan and every custom package, {offPct}% off until {HOLIDAY.ends}. Start now and you
          keep the holiday rate for as long as you stay with us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 w-full"
        >
          <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/45">
            Offer ends in
          </p>
          <Countdown />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#plans"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#f3d27a] to-[#c8992e] px-7 py-3.5 font-bold text-[#3a2a06] shadow-lg shadow-black/30 transition-transform hover:scale-[1.03]"
          >
            <Gift className="h-5 w-5" />
            See the holiday plans
          </a>
          <a
            href="#builder"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#f3d27a] hover:text-[#f3d27a]"
          >
            <Sparkles className="h-5 w-5" />
            Build your own package
          </a>
        </motion.div>

        <p className="mt-6 text-xs text-white/45">
          No code needed · Ends {HOLIDAY.ends} · Cancel any month
        </p>
      </div>

      {/* ---- the snowy foreground: drift, pines, and Santa in the chimney ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <Pine className="absolute bottom-10 left-[3%] w-14 opacity-90 sm:w-20 lg:w-24" />
        <Pine className="absolute bottom-16 left-[14%] hidden w-12 opacity-70 sm:block lg:w-16" />
        <Pine className="absolute bottom-10 right-[4%] w-14 opacity-90 sm:w-20 lg:w-24" />
        <Pine className="absolute bottom-16 right-[15%] hidden w-12 opacity-70 sm:block lg:w-16" />

        <SantaChimney className="absolute bottom-6 left-1/2 w-56 -translate-x-1/2 sm:w-72 lg:w-96" />

        {/* the drift itself, sitting on top of everything's feet */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="relative block h-32 w-full text-white sm:h-40 md:h-48"
        >
          <path
            d="M0 150 C 180 96 300 196 470 150 C 610 112 700 60 860 92 C 1010 122 1090 190 1240 160 C 1330 142 1390 150 1440 134 L1440 240 L0 240 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
