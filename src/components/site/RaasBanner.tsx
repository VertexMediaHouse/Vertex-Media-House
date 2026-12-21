import { ArrowRight } from "lucide-react";

export function RaasBanner() {
  return (
    <div className="px-4 sm:px-6 md:px-8 py-4">
      <a
        href="/raas"
        className="group mx-auto flex max-w-4xl flex-col sm:flex-row items-start sm:items-center gap-3 rounded-2xl liquid-glass border border-black/10 dark:border-white/10 px-5 py-4 transition-all hover:border-[#ff4d31]/50"
      >
        <span className="shrink-0 rounded-full bg-[#ff4d31] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
          New
        </span>
        <span className="text-sm md:text-base text-neutral-700 dark:text-neutral-300">
          <b className="text-neutral-950 dark:text-white">RaaS for local businesses</b> — we manage
          your Google Business Profile, WhatsApp and bookings
        </span>
        <ArrowRight className="hidden sm:block ml-auto h-4 w-4 shrink-0 text-[#ff4d31] transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}
