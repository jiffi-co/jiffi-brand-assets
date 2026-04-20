import { JiffiLogo } from "./Logo";

/**
 * Jiffi footer.
 *
 * Large wordmark top-left, nav columns (Explore, Solutions, Technologies),
 * social links, address block, newsletter signup strap ("Join the Clarity
 * Club"). Navy background, Blue Tint 3 text (professional mode).
 */

export interface FooterProps {
  columns?: { title: string; links: { label: string; href: string }[] }[];
  address?: string;
  socials?: { label: string; href: string }[];
}

const defaultColumns = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about-us" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Clients", href: "/clients" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Workforce management", href: "/solutions/workforce-management-consulting" },
      { label: "Enterprise tools", href: "/solutions/enterprise-process-automation" },
      { label: "Fractional leadership", href: "/solutions/fractional-tech-leadership" },
      { label: "HR tech", href: "/solutions/hris-consultant" },
      { label: "Supply chain", href: "/solutions/supply-chain-optimisation" },
    ],
  },
];

export function Footer({
  columns = defaultColumns,
  address = "Unit 1/136 Cronulla St, Cronulla NSW 2230",
  socials = [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
}: FooterProps) {
  return (
    <footer className="bg-jiffi-navy text-jiffi-blue-3">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <JiffiLogo fill="#D5E6FF" className="w-32 mb-6" />
          <p className="font-serif text-h3 leading-tight mb-4">Join the Clarity Club</p>
          <p className="font-sans text-body mb-4">Lock-in, it's story time.</p>
          <p className="font-sans text-small">{address}</p>
          <p className="font-sans text-small mt-1">www.jiffi.co &middot; 0402 549 251</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans font-bold text-body mb-3 text-jiffi-white">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="font-sans text-small hover:text-jiffi-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="font-sans font-bold text-body mb-3 text-jiffi-white">Follow</h4>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="font-sans text-small hover:text-jiffi-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-8 flex flex-col sm:flex-row justify-between gap-2 font-sans text-small">
        <span>Tech specialists. Clarity makers.</span>
        <span>© {new Date().getFullYear()} Jiffi Consultancy Pty Ltd</span>
      </div>
    </footer>
  );
}
