import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { HERO_IMAGE, RESTAURANT_INFO } from '../data/cantinaData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between bg-[#161513] text-[#FAF7F2] overflow-hidden"
    >
      <div className="absolute inset-0">
        <EditorialImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          fallbackTitle="El Camion Cantina"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141311]/92 via-[#141311]/62 to-[#141311]/45"
        />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-14 pb-10 sm:pt-24 sm:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm tracking-wide text-[#FAF7F2]/85 mb-5">
            <span>
              {RESTAURANT_INFO.addressLine1} · {RESTAURANT_INFO.neighborhood}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="text-[#FAF7F2]/75">Proposed Concept by MRYNX Web Studio</span>
          </div>

          <p className="font-display text-base sm:text-lg tracking-[0.18em] uppercase text-[#F3D5C8] font-medium mb-3">
            EL CAMION CANTINA
          </p>

          <h1 className="font-display text-[clamp(2.35rem,5vw,4.25rem)] leading-[1.08] font-semibold tracking-tight text-[#FAF7F2] text-balance mb-6">
            A Taste of Mexico in the Heart of NYC.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#FAF7F2]/90 max-w-xl mb-9 tracking-[0.01em]">
            Hand-pressed heirloom masa, slow-simmered regional salsas, and warm agave hospitality
            imagined for Avenue A in New York&apos;s East Village.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              EXPLORE MENU
            </a>
            <a
              href={RESTAURANT_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF7F2] border border-[#FAF7F2]/55 hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>GET DIRECTIONS</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[#FAF7F2]/15 bg-[#141311]/75 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs sm:text-sm text-[#FAF7F2]/85">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E69C86] shrink-0" aria-hidden="true" />
              <span>{RESTAURANT_INFO.fullAddress}</span>
            </span>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-[#FAF7F2] transition-colors underline-offset-4 hover:underline"
            >
              <Phone className="w-4 h-4 text-[#E69C86] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
          <span className="text-[#FAF7F2]/70">
            Concept preview · Not the official restaurant website
          </span>
        </div>
      </div>
    </section>
  );
}
