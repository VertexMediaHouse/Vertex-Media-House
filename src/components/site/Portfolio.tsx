import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import SpotlightCard from "./SpotlightCard";
import { SectionGlow } from "./SectionGlow";
import { serviceList } from "@/components/services/ServicePage";
import {
  ChannelAvatar,
  FeedCard,
  ReactionThumbSamples,
  ThumbnailGrid,
} from "@/components/services/ServiceVisuals";

// Clips are real edits; the tags describe the cut, not a named film.
const shortForm = [
  { src: "/assets/video/shortform/1.mp4", tag: "Trailer reaction" },
  { src: "/assets/video/shortform/2.mp4", tag: "Scene reaction" },
  { src: "/assets/video/shortform/3.mp4", tag: "First-time watch" },
  { src: "/assets/video/shortform/4.mp4", tag: "Spoiler talk" },
  { src: "/assets/video/shortform/5.mp4", tag: "Hot take" },
  { src: "/assets/video/shortform/6.mp4", tag: "Episode reaction" },
  { src: "/assets/video/shortform/7.mp4", tag: "Ending explained" },
];

function ShortFormWork() {
  return (
    <div className="marquee-mask overflow-hidden w-full">
      <div className="flex w-max gap-4 md:gap-6 animate-marquee hover:[animation-play-state:paused] py-4">
        {[...shortForm, ...shortForm].map((clip, index) => (
          <div key={index} className="w-[170px] md:w-[300px] flex-shrink-0">
            <SpotlightCard
              className="group h-full p-4 md:p-5 rounded-x liquid-glass dark:!bg-white/[0.04] border-white/40 dark:border-white/10 backdrop-blur-xl"
              spotlightColor="rgba(120, 140, 180, 0.28)"
              darkSpotlightColor="rgba(255, 255, 255, 0.18)"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-x bg-neutral-900/50">
                <video
                  src={clip.src}
                  loop
                  muted
                  playsInline
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {clip.tag}
                </span>
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-x" />
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}

// Movie-reaction work. The stills and clips are real edits; the channel names, subscriber counts
// and view counts are PLACEHOLDERS — swap them for the client's own before this goes live, and do
// not use another creator's channel name here.
const longForm = [
  {
    src: "/assets/imgs/longform/podcast-1.webp",
    video: "/assets/video/longform/podcast-1.mp4",
    title: "First time watching Dune: Part Two — full movie reaction",
    ch: "The Reel Room",
    subs: "412K",
    views: "1.2M views · 2 weeks ago",
    dur: "58:47",
    tag: "Movie reaction",
  },
  {
    src: "/assets/imgs/longform/interview-1.webp",
    video: "/assets/video/longform/interview-1.mp4",
    title: "Oppenheimer absolutely broke me | first-time watch",
    ch: "Second Watch",
    subs: "268K",
    views: "684K views · 3 weeks ago",
    dur: "45:12",
    tag: "First-time watch",
  },
  {
    src: "/assets/imgs/longform/podcast-2.webp",
    video: "/assets/video/longform/podcast-2.mp4",
    title: "We finally watched The Godfather and we have notes",
    ch: "The Reel Room",
    subs: "412K",
    views: "412K views · 1 month ago",
    dur: "1:04:12",
    tag: "Movie reaction",
  },
  {
    src: "/assets/imgs/longform/interview-2.webp",
    video: "/assets/video/longform/interview-2.mp4",
    title: "The Interstellar ending, explained scene by scene",
    ch: "Late Pass Cinema",
    subs: "96K",
    views: "268K views · 1 month ago",
    dur: "16:40",
    tag: "Breakdown",
  },
];

function LongFormWork() {
  return (
    <div className="mx-auto w-[90%] max-w-5xl grid sm:grid-cols-2 gap-x-5 gap-y-8">
      {longForm.map((v) => (
        <FeedCard key={v.title} item={v} />
      ))}
    </div>
  );
}

function ThumbnailWork() {
  return (
    <div className="mx-auto w-[90%] space-y-12">
      <div>
        <h3 className="mb-1 text-lg font-bold text-neutral-900 dark:text-white">
          Reaction thumbnails
        </h3>
        <p className="mb-6 text-sm text-neutral-500">
          Sample designs in the style we cut for reaction channels — our own copy and stock faces,
          so you can see the treatment before you send us a frame.
        </p>
        <ReactionThumbSamples />
      </div>
      <div>
        <h3 className="mb-1 text-lg font-bold text-neutral-900 dark:text-white">Client work</h3>
        <p className="mb-6 text-sm text-neutral-500">
          Thumbnails we designed and shipped for channels we work with.
        </p>
        <ThumbnailGrid />
      </div>
    </div>
  );
}

// Real managed channels, straight from YouTube Studio.
const dashboards = [
  {
    src: "/assets/imgs/dashboards/retirehow.webp",
    name: "RetireHow & DollarFar",
    handle: "@retirehow",
    note: "Retirement and cost-of-living explainers. We run strategy, edits, thumbnails and uploads.",
    stats: [
      { icon: Eye, value: "14.5K", label: "views / 7 days" },
      { icon: TrendingUp, value: "89.8", label: "watch hours" },
      { icon: Users, value: "99.3%", label: "new viewers" },
    ],
  },
  {
    src: "/assets/imgs/dashboards/wanderbloom.webp",
    name: "WanderBloom",
    handle: "@wanderbloom",
    note: "Travel and lifestyle entertainment. Full channel management, three uploads a week.",
    stats: [
      { icon: Eye, value: "125.4K", label: "views / 28 days" },
      { icon: TrendingUp, value: "7.8K", label: "watch hours" },
      { icon: Users, value: "+1.2K", label: "subscribers" },
    ],
  },
];

export function ChannelWork() {
  return (
    <div className="mx-auto w-[90%] grid lg:grid-cols-2 gap-6">
      {dashboards.map((d) => (
        <figure
          key={d.name}
          className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#111113] shadow-xl shadow-black/5"
        >
          <img
            src={d.src}
            alt={`${d.name} YouTube Studio dashboard`}
            loading="lazy"
            className="w-full border-b border-black/10 dark:border-white/10"
          />
          <figcaption className="px-5 py-4">
            <div className="flex items-center gap-3">
              <ChannelAvatar name={d.name} className="h-10 w-10 text-xs" />
              <div className="min-w-0">
                <p className="font-bold text-neutral-900 dark:text-white">{d.name}</p>
                <p className="text-sm text-neutral-500">{d.handle}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-neutral-500">{d.note}</p>
            <dl className="mt-4 grid grid-cols-3 gap-2">
              {d.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.04] px-3 py-2.5"
                >
                  <dt className="flex items-center gap-1.5 text-[11px] text-neutral-500">
                    <s.icon className="h-3.5 w-3.5 text-[#ff4d31]" />
                    {s.label}
                  </dt>
                  <dd className="mt-1 text-lg font-bold tabular-nums text-neutral-900 dark:text-white">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const panels: Record<string, React.ComponentType> = {
  "short-form": ShortFormWork,
  "long-form": LongFormWork,
  thumbnails: ThumbnailWork,
  "youtube-management": ChannelWork,
};

export function Portfolio() {
  const [active, setActive] = React.useState(serviceList[0].slug);
  const current = serviceList.find((s) => s.slug === active)!;
  const Panel = panels[active];

  return (
    <section
      id="portfolio"
      className="relative w-full overflow-hidden px-4 sm:px-6 md:px-8 py-12 md:py-20 bg-white dark:bg-black/50"
    >
      <SectionGlow />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] backdrop-blur-md px-3 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31]" />
            Our Work
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-950 dark:text-white max-w-4xl">
            Our <span className="text-[#ff4d31] dark:text-[#ff4d31]">Edits</span>
          </h2>
          <p className="mt-8 max-w-2xl text-base md:text-lg text-neutral-600 dark:text-neutral-400">
            Movie and TV reactions: full first-time watches, trailer breakdowns, the Shorts cut from
            them and the channels we run. Pick a category below.
          </p>

          <div
            role="tablist"
            aria-label="Portfolio category"
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-neutral-100 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/10 w-full sm:w-auto"
          >
            {serviceList.map((s) => (
              <button
                key={s.slug}
                role="tab"
                aria-selected={active === s.slug}
                aria-controls="portfolio-panel"
                onClick={() => setActive(s.slug)}
                className={cn(
                  "relative flex items-center justify-center gap-2 px-4 md:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors",
                  active === s.slug
                    ? "text-neutral-900 dark:text-white"
                    : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white",
                )}
              >
                {active === s.slug && (
                  <motion.span
                    layoutId="portfolio-tab"
                    className="absolute inset-0 rounded-xl bg-white dark:bg-white/10 shadow-sm"
                  />
                )}
                <s.icon className={cn("relative h-4 w-4", active === s.slug && "text-[#ff4d31]")} />
                <span className="relative whitespace-nowrap">{s.tab}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            id="portfolio-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <Panel />
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center">
          <Link
            to="/services/$slug"
            params={{ slug: current.slug }}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-900 dark:text-white hover:border-[#ff4d31] hover:text-[#ff4d31] transition-colors"
          >
            More on {current.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
