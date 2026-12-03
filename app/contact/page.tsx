import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "../data/site";
import { payments } from "../data/services";
import { InquiryForm } from "../components/contact/InquiryForm";
import { CalEmbed } from "../components/contact/CalEmbed";
import { SubpageShell } from "../components/layout/SubpageShell";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Brandan Pratt — full-stack software developer based in Nassau, The Bahamas. Book an intro call or send a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SubpageShell
      title="Get in touch"
      intro="Hiring, collaborating, or have a project in mind? Book a quick call or send a message, and I'll get back to you within one business day."
    >
      <section id="book" className="scroll-mt-12">
        <h2 className="eyebrow mb-5">Book a call</h2>
        <CalEmbed />
      </section>

      <section className="mt-20 grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="eyebrow mb-4">Or write to me</h2>
          <ul className="space-y-5">
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">Email</span>
              <a href={`mailto:${site.email}`} className="link-accent">{site.email}</a>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">Based in</span>
              <span className="text-fg">{site.location} · US Eastern</span>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">Payment</span>
              <span className="text-fg">{payments.summary}</span>
            </li>
            <li className="flex gap-5 pt-2">
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-accent">LinkedIn</a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="link-accent">GitHub</a>
            </li>
          </ul>
        </div>
        <div className="relative">
          <Suspense fallback={null}>
            <InquiryForm />
          </Suspense>
        </div>
      </section>
    </SubpageShell>
  );
}
