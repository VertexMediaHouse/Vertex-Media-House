import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Building2 } from "lucide-react";
import { LegalPage } from "@/components/site/LegalPage";
import { Button } from "@/components/ui/button";
import { breadcrumbs, seo } from "@/lib/seo";

const EMAIL = "dhrumil@vertexmediahouse.com";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact | Vertex Media House, Ahmedabad",
      description:
        "Contact Vertex Media House and Vertex Tech House in Ahmedabad, Gujarat, India. Email, WhatsApp or book a call.",
      path: "/contact",
      jsonLd: [breadcrumbs(["Contact", "/contact"])],
    }),
  component: Contact,
});

const rows = [
  { icon: Building2, label: "Business", value: "Vertex Media House · Vertex Tech House" },
  {
    icon: MapPin,
    label: "Address",
    value:
      "Amulya Complex, 302, Bhudarpura Rd, Ambawadi Bazar, Ambawadi, Ahmedabad, Gujarat 380006, India",
  },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 937 443 7070",
    href: "https://wa.me/+919374437070",
  },
];

function Contact() {
  return (
    <LegalPage title="Contact us">
      <p>Questions about our services, RaaS or your data? Reach us any of these ways.</p>
      <ul className="!list-none !pl-0 mt-8 grid gap-4">
        {rows.map((r) => (
          <li
            key={r.label}
            className="flex items-start gap-4 rounded-2xl liquid-glass border border-black/10 dark:border-white/10 p-5"
          >
            <r.icon className="h-5 w-5 mt-0.5 shrink-0 text-[#ff4d31]" />
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {r.label}
              </span>
              {r.href ? (
                <a href={r.href} className="break-all">
                  {r.value}
                </a>
              ) : (
                <span className="text-neutral-900 dark:text-white">{r.value}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <Button
        className="mt-8 rounded-xl px-6 py-3 h-auto bg-[#ff4d31] text-white hover:bg-[#e8462c]"
        data-cal-link="dhrumil-sanghvi/15min"
        data-cal-config='{"layout":"month_view"}'
      >
        Book a Call
      </Button>
    </LegalPage>
  );
}
