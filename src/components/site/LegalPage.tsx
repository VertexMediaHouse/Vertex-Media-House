import * as React from "react";
import { PageShell } from "./PageShell";
import { SectionGlow } from "./SectionGlow";

/** Plain text page (privacy, terms, contact) in the site's shell. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell cta={false}>
      <section className="relative w-full px-4 sm:px-6 md:px-8 pt-10 md:pt-16 pb-12">
        <SectionGlow />
        <article className="relative mx-auto max-w-3xl text-neutral-700 dark:text-neutral-300 leading-relaxed [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-neutral-950 dark:[&_h2]:text-white [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1.5 [&_a]:text-[#ff4d31] [&_a]:underline [&_a]:underline-offset-2">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-neutral-950 dark:text-white">
            {title}
          </h1>
          {updated && <p className="text-sm text-neutral-500">Last updated: {updated}</p>}
          {children}
        </article>
      </section>
    </PageShell>
  );
}
