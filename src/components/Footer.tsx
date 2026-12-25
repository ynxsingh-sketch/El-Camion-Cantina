import { RESTAURANT_INFO } from '../data/cantinaData';

const FOOTER_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Sample Menu', href: '#menu' },
  { label: 'Food Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
  { label: 'Reservation Enquiry', href: '#reservations' },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#1C1B19] text-[#FAF7F2] py-14 lg:py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF7F2]/12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-[#FAF7F2] inline-block mb-3"
            >
              EL CAMION CANTINA
            </a>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-sm">
              Mexican cantina dining concept for {RESTAURANT_INFO.addressLine1},{' '}
              {RESTAURANT_INFO.addressLine2}. Crafted with warm hospitality and bold regional
              flavors.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#E8A592] mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FAF7F2] transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#E8A592] mb-3">
              Location &amp; Contact
            </h3>
            <address className="not-italic space-y-2 text-sm text-[#FAF7F2]/80">
              <p>{RESTAURANT_INFO.fullAddress}</p>
              <p>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="tabular-nums hover:text-[#FAF7F2] transition-colors underline-offset-4 hover:underline"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={RESTAURANT_INFO.emailHref}
                  className="hover:text-[#FAF7F2] transition-colors underline-offset-4 hover:underline break-all"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#FAF7F2]/60 pt-1">
                Hours: {RESTAURANT_INFO.hoursStatus}
              </p>
            </address>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF7F2]/65">
          <p>{RESTAURANT_INFO.conceptDisclaimer} Menu items and prices are illustrative.</p>
          <p className="text-[#FAF7F2]/80 font-medium shrink-0">{RESTAURANT_INFO.studioCredit}</p>
        </div>
      </div>
    </footer>
  );
}
