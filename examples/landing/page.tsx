/**
 * Example Jiffi landing page.
 *
 * Demonstrates the canonical homepage treatment: nav, hero, value
 * proposition, service cards, CTA close, footer. Plug in `@jiffi/brand-assets`
 * tokens, fonts, and components. Use as a starting point for generating
 * any Jiffi web surface.
 *
 * Requires the Jiffi Tailwind preset (../../tokens/tailwind.preset.ts) and
 * fonts.css + tokens.css + globals.css imported at the root.
 */

import { Nav } from "../../components/Nav";
import { Hero } from "../../components/Hero";
import { Card } from "../../components/Card";
import { CTASection } from "../../components/CTASection";
import { Footer } from "../../components/Footer";
import { ClarityCharacter, ChaosCharacter } from "../../components/Character";

export default function LandingPage() {
  return (
    <main className="bg-jiffi-white text-jiffi-navy">
      <Nav ctaLabel="Book a clarity call" ctaHref="/book" />

      <Hero
        heading={<>Chaos out. <em className="not-italic">Clarity in.</em></>}
        sub="The tech agency that actually fixes things."
        body="Everything's confusing. Tech was supposed to make life easier. Instead, it gave us 47 logins, five dashboards, and a migraine."
        cta={{ label: "Book a clarity call", href: "/book" }}
        aside="(If you came here for jargon, you've taken a wrong turn.)"
      />

      {/* Value proposition */}
      <section className="px-6 py-20 bg-jiffi-off-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-h1 leading-tight tracking-jiffi mb-6">
            That's where we come in.
          </h2>
          <p className="font-sans text-lead leading-relaxed">
            We're not a tech consultancy. We're a tech agency, the kind that actually builds,
            embeds, and fixes what others just PowerPoint about. We make your systems talk to
            each other, your team breathe easier, and your CFO stop sweating. Then we'll grab
            a drink with you, because we're fun like that.
          </p>
        </div>
      </section>

      {/* Service cards grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-h1 leading-tight tracking-jiffi mb-10 text-center">
            We help growing businesses untangle the mess.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card
              title="Workforce &amp; time"
              body="Rosters, timesheets, payroll, and awards, all wired to each other instead of all wired to cause a migraine."
              character={<ClarityCharacter className="w-full h-full object-contain" />}
            />
            <Card
              title="Enterprise tools"
              body="M365, Google Workspace, ClickUp, and Atlassian, optimised for the way your team actually works."
            />
            <Card
              title="Fractional leadership"
              body="C-suite tech and ops leadership sized for your business, not an enterprise twice as big."
              character={<ChaosCharacter className="w-full h-full object-contain" />}
            />
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to end the chaos?"
        body="If you've made it this far, you don't need more copy. You need a chat."
        cta={{ label: "Book a clarity call", href: "/book" }}
        character={<ClarityCharacter className="w-full h-auto" />}
      />

      <Footer />
    </main>
  );
}
