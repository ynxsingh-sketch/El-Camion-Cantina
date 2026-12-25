import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
  { label: 'Contact', href: '#reservations' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#1E1D1B]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E1D1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B84A2E]"
        >
          EL CAMION CANTINA
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1E1D1B]/80 hover:text-[#B84A2E] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B84A2E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            className="hidden md:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183026]"
          >
            Reserve Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#1E1D1B] hover:text-[#B84A2E] transition-colors focus-visible:outline-2 focus-visible:outline-[#B84A2E]"
          >
            {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#FAF7F2] border-t border-[#1E1D1B]/10 px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="flex items-center min-h-[44px] px-2 text-base font-medium text-[#1E1D1B] hover:text-[#B84A2E] border-b border-[#1E1D1B]/8 last:border-b-0 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#reservations"
              onClick={handleNavClick}
              className="flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors"
            >
              Reserve Enquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
