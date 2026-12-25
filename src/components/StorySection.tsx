import { RESTAURANT_INFO, STORY_IMAGE } from '../data/cantinaData';
import { EditorialImage } from './EditorialImage';

const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Heirloom Corn & Salsas',
    detail:
      'Every taco begins with warm masa pressed to order, paired with charred tomatillo, roasted morita, and smoky guajillo salsas.',
  },
  {
    number: '02.',
    title: 'Agave & Cantina Bar',
    detail:
      'Small-batch mezcal, blanco tequila, fresh-pressed citrus, and zero-proof hibiscus and cinnamon aguas frescas poured into the night.',
  },
  {
    number: '03.',
    title: 'Avenue A Gathering',
    detail:
      'Designed around candlelit tables, terracotta textures, and the unhurried conviviality of a modern New York Mexican cantina.',
  },
] as const;

export function StorySection() {
  return (
    <section id="story" className="bg-[#FAF7F2] py-20 lg:py-28 border-b border-[#1E1D1B]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B84A2E] mb-3">
                Our Story
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.14] font-semibold text-[#183026] text-balance mb-6">
                Mexican Culinary Tradition Meets East Village Nightlife
              </h2>

              <div className="space-y-5 text-base leading-[1.7] text-[#1E1D1B]/85 max-w-[65ch]">
                <p>
                  At the heart of Mexican cantina culture is generosity at the table—the aroma of
                  warm corn tortillas hitting a seasoned plancha, bright citrus squeezed over crisp
                  carnitas, and bowls of roasted salsa shared among friends before the evening
                  unfolds.
                </p>
                <p>
                  Set at {RESTAURANT_INFO.addressLine1} in Manhattan&apos;s East Village, this
                  editorial website concept captures the warmth of terracotta plaster, deep forest
                  green booths, and the lively neighborhood rhythm that defines dining along
                  Avenue A.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1E1D1B]/12 text-xs leading-relaxed text-[#5E5952]">
              Editorial Note: {RESTAURANT_INFO.conceptDisclaimer} No historical claims or
              unverified accolades are presented on this page.
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-sm bg-[#23201C] min-h-[360px] lg:min-h-[480px]">
              <EditorialImage
                src={STORY_IMAGE.src}
                alt={STORY_IMAGE.alt}
                fallbackTitle="Cantina Dining Room"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-[#5E5952] tracking-wide">
              Atmospheric concept study — Terracotta plaster, forest banquettes, and agave bar
              shelving.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#1E1D1B]/12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.number}>
              <h3 className="font-display text-lg font-semibold text-[#183026] mb-2">
                <span className="text-[#B84A2E] mr-2 tabular-nums">{pillar.number}</span>{' '}
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5E5952]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
