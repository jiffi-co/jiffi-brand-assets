import { JiffiLogo } from "./Logo";
import { Button } from "./Button";

/**
 * Jiffi navigation bar.
 *
 * Wordmark on the left, plain-sans nav items in the centre, time-in-Sydney
 * indicator plus dark circle CTA button on the right. Mirrors the live
 * jiffi.co nav treatment.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface NavProps {
  items?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

const defaultItems: NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Our Process", href: "/how-we-work" },
  { label: "Meet us", href: "/about-us" },
  { label: "Clients", href: "/clients" },
  { label: "Results", href: "/clients/case-studies" },
];

export function Nav({ items = defaultItems, ctaLabel = "Chat", ctaHref = "/book" }: NavProps) {
  return (
    <nav className="bg-jiffi-white text-jiffi-navy border-b border-[#E2E2EA]">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center gap-8">
        <a href="/" aria-label="Jiffi home">
          <JiffiLogo fill="#0F063C" className="h-6 w-auto" />
        </a>
        <ul className="hidden md:flex items-center gap-6 flex-1 justify-center">
          {items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-sans text-body text-jiffi-navy hover:text-jiffi-blue no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden sm:inline font-sans text-small text-jiffi-navy/70">
            SYD {new Date().toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit", timeZone: "Australia/Sydney" })}
          </span>
          <Button variant="primary" size="md" onClick={() => { window.location.href = ctaHref; }}>
            {ctaLabel}
          </Button>
        </div>
      </div>
    </nav>
  );
}
