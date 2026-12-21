import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Star,
  Megaphone,
  Clock,
  ChartLine,
  ShieldCheck,
  Bot,
  CalendarCheck,
  Inbox,
  HeartPulse,
  FileBarChart,
  Stethoscope,
  Sparkles,
  GraduationCap,
  MessageCircle,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { SectionGlow } from "@/components/site/SectionGlow";
import { SectionWrap } from "@/components/services/ServiceVisuals";
import { ServiceCard } from "@/components/edit/EditSections";
import { Button } from "@/components/ui/button";
import { SITE, breadcrumbs, provider, seo } from "@/lib/seo";

const WHATSAPP = "https://wa.me/+919374437070";

export const Route = createFileRoute("/raas")({
  head: () =>
    seo({
      title: "RaaS by Vertex | Google Business Profile, WhatsApp & Bookings for Local Businesses",
      description:
        "RaaS by Vertex manages your Google Business Profile (review replies, posts, hours, reports), a WhatsApp AI receptionist and appointment bookings for clinics and coaching classes in Ahmedabad.",
      path: "/raas",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "RaaS by Vertex",
          serviceType: "Google Business Profile management, WhatsApp receptionist and bookings",
          url: `${SITE}/raas`,
          provider,
          areaServed: { "@type": "City", name: "Ahmedabad" },
          offers: tiers.map((t) => ({
            "@type": "Offer",
            name: `${t.name} plan`,
            price: t.price,
            priceCurrency: "INR",
          })),
        },
        breadcrumbs(["RaaS", "/raas"]),
      ],
    }),
  component: Raas,
});

const gbp = [
  {
    icon: Star,
    title: "Reply to reviews",
    description: "Every Google review gets a timely, on-brand reply, approved by you.",
  },
  {
    icon: Megaphone,
    title: "Posts and offers",
    description: "We publish updates, offers and events to your profile on a regular schedule.",
  },
  {
    icon: Clock,
    title: "Hours and business info",
    description: "Opening hours, holiday hours, phone, services and description kept up to date.",
  },
  {
    icon: ChartLine,
    title: "Weekly performance reports",
    description: "Views, searches, calls and direction requests from your profile, every week.",
  },
];

const features = [
  {
    icon: Bot,
    title: "WhatsApp AI receptionist",
    description: "Answers common questions on WhatsApp and hands complex chats to your team.",
  },
  {
    icon: CalendarCheck,
    title: "Bookings and reminders",
    description: "Patients and students book slots, and get reminders before they are due.",
  },
  {
    icon: Inbox,
    title: "Leads inbox",
    description: "Enquiries from Google, WhatsApp and your website in one place.",
  },
  {
    icon: HeartPulse,
    title: "Patient follow-ups",
    description: "Automatic follow-up messages after a visit, so no one falls through the cracks.",
  },
  {
    icon: FileBarChart,
    title: "Monday results report",
    description: "A short report every Monday: enquiries, bookings, reviews and what changed.",
  },
];

const steps = [
  ["Sign up", "Book a demo or message us on WhatsApp. We pick a plan together."],
  [
    "Connect Google + WhatsApp",
    "You sign in with Google and grant access to your Business Profile, and link your WhatsApp Business number.",
  ],
  ["We set it up in one day", "We configure replies, posts, bookings and reports. You approve."],
];

const audiences = [
  {
    icon: Stethoscope,
    title: "Dental clinics",
    description:
      "Check-up and treatment bookings on WhatsApp, reminders before every visit, follow-ups after, and replies to every Google review.",
  },
  {
    icon: Sparkles,
    title: "Skin & hair clinics",
    description:
      "Consultation bookings, reminders between sessions, and offers and before-care updates posted to your Google profile.",
  },
  {
    icon: GraduationCap,
    title: "Coaching classes",
    description:
      "Batch, timing and fee enquiries answered on WhatsApp, demo-class bookings, and timings kept current on Google.",
  },
];

const tiers = [
  { name: "Start", price: 2999 },
  { name: "Grow", price: 6999 },
  { name: "Pro", price: 12999 },
];

const SETUP = 9999;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function CtaButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Button
        className="rounded-xl px-6 py-3 h-auto bg-[#ff4d31] text-white hover:bg-[#e8462c]"
        data-cal-link="dhrumil-sanghvi/15min"
        data-cal-config='{"layout":"month_view"}'
      >
        Book a demo
      </Button>
      <Button
        asChild
        className="rounded-xl px-6 py-3 h-auto bg-green-500 text-white hover:bg-green-600"
      >
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <MessageCircle />
          WhatsApp +91 937 443 7070
        </a>
      </Button>
    </div>
  );
}

function Raas() {
  return (
    <PageShell>
      <section className="relative w-full overflow-hidden px-4 sm:px-6 md:px-8 pt-10 md:pt-16 pb-12">
        <SectionGlow />
        <div className="relative mx-auto max-w-4xl text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full liquid-glass border border-white/30 dark:border-white/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-neutral-700 dark:text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31] animate-pulse" />
            New from Vertex
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-950 dark:text-white leading-[1.02]"
          >
            <span className="text-[#ff4d31]">RaaS by Vertex</span> — Google Business, WhatsApp and
            bookings on autopilot for local businesses.
          </motion.h1>
          <p className="mt-6 max-w-2xl text-lg lg:text-xl text-neutral-600 dark:text-neutral-400">
            Built for clinics and coaching classes in Ahmedabad.
          </p>
          <CtaButtons className="mt-8 justify-center" />
        </div>
      </section>

      <SectionWrap
        eyebrow="Google Business Profile"
        title={
          <>
            What RaaS does with your <span className="text-[#ff4d31]">Google Business Profile</span>
          </>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gbp.map((d, i) => (
            <ServiceCard key={d.title} {...d} index={i} />
          ))}
        </div>
        <div className="mt-10 mx-auto max-w-3xl flex gap-4 rounded-2xl liquid-glass border border-black/10 dark:border-white/10 p-6">
          <ShieldCheck className="h-6 w-6 shrink-0 text-[#ff4d31]" />
          <p className="text-neutral-700 dark:text-neutral-300">
            <b className="text-neutral-950 dark:text-white">Your profile, your permission.</b> We
            only manage Google Business Profiles that the business owner has authorised us to
            manage, through Google's official sign-in and permissions. Owners can revoke our access
            at any time from their Google Account or Business Profile settings. See our{" "}
            <a href="/privacy-policy" className="text-[#ff4d31] underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </SectionWrap>

      <SectionWrap eyebrow="And more" title="Everything else on autopilot">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((d, i) => (
            <ServiceCard key={d.title} {...d} index={i} />
          ))}
        </div>
      </SectionWrap>

      <SectionWrap eyebrow="How it works" title="Live in three steps">
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map(([title, body], i) => (
            <li
              key={title}
              className="rounded-2xl liquid-glass border border-black/10 dark:border-white/10 p-6"
            >
              <span className="font-mono text-sm text-[#ff4d31]">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold text-neutral-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-neutral-600 dark:text-neutral-400">{body}</p>
            </li>
          ))}
        </ol>
      </SectionWrap>

      <SectionWrap
        eyebrow="Who it's for"
        title={
          <>
            Made for <span className="text-[#ff4d31]">local businesses</span>
          </>
        }
        subtitle="Businesses that live on appointments, enquiries and their Google rating."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {audiences.map((a, i) => (
            <ServiceCard key={a.title} {...a} index={i} />
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
          <MapPin className="h-4 w-4 text-[#ff4d31]" />
          Currently onboarding businesses in Ahmedabad, Gujarat.
        </p>
      </SectionWrap>

      <SectionWrap
        eyebrow="Pilot pricing"
        title={
          <>
            Simple <span className="text-[#ff4d31]">monthly</span> plans
          </>
        }
        subtitle="Introductory rates for our pilot businesses. Billed monthly, cancel anytime."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto max-w-5xl items-stretch">
          {tiers.map((t, i) => {
            const featured = i === 1;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={
                  featured
                    ? "relative flex flex-col rounded-3xl p-7 md:p-8 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-2xl shadow-[#ff4d31]/10 md:-my-3"
                    : "relative flex flex-col rounded-3xl p-7 md:p-8 liquid-glass border border-black/10 dark:border-white/10"
                }
              >
                <div className="flex items-center justify-between">
                  <p
                    className={`font-mono text-xs uppercase tracking-widest ${featured ? "text-[#ff8a6b] dark:text-[#ff4d31]" : "text-neutral-500"}`}
                  >
                    {t.name}
                  </p>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d31]" />
                </div>
                <p
                  className={`mt-6 text-5xl font-extrabold tracking-tight tabular-nums ${featured ? "" : "text-neutral-950 dark:text-white"}`}
                >
                  {inr(t.price)}
                </p>
                <p
                  className={`mt-1 text-sm ${featured ? "opacity-60" : "text-neutral-500 dark:text-neutral-400"}`}
                >
                  per month
                </p>
                <div
                  className={`my-6 h-px border-t border-dashed ${featured ? "border-white/20 dark:border-black/15" : "border-neutral-300 dark:border-white/15"}`}
                />
                <p
                  className={`flex items-baseline justify-between font-mono text-xs ${featured ? "opacity-70" : "text-neutral-500 dark:text-neutral-400"}`}
                >
                  <span className="uppercase tracking-widest">Setup</span>
                  <span className="tabular-nums">{inr(SETUP)} one-time</span>
                </p>
                <Button
                  className={
                    featured
                      ? "group mt-8 w-full rounded-xl py-3 h-auto bg-[#ff4d31] text-white hover:bg-[#e8462c]"
                      : "group mt-8 w-full rounded-xl py-3 h-auto bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                  }
                  data-cal-link="dhrumil-sanghvi/15min"
                  data-cal-config='{"layout":"month_view"}'
                >
                  Book a demo
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-sm text-neutral-500 dark:text-neutral-400">
            Not sure which plan fits? We'll recommend one on a free demo call, or message us on
            WhatsApp.
          </p>
          <CtaButtons className="justify-center" />
        </div>
      </SectionWrap>
    </PageShell>
  );
}
