import { useCallback, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cantinaData';
import { getNextGalleryIndex } from '../utils/cantina';
import { EditorialImage } from './EditorialImage';
import { GalleryLightbox } from './GalleryLightbox';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleNavigate = useCallback((direction: 'prev' | 'next') => {
    setActiveIndex((prev) => {
      if (prev === null) {
        return 0;
      }
      return getNextGalleryIndex(prev, direction, GALLERY_PHOTOS.length);
    });
  }, []);

  return (
    <section id="gallery" className="bg-[#FAF7F2] py-20 lg:py-28 border-b border-[#1E1D1B]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B84A2E] mb-3">
            Food &amp; Atmosphere Gallery
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.14] font-semibold text-[#183026] text-balance mb-4">
            From the Plancha &amp; the Agave Bar
          </h2>
          <p className="text-base leading-relaxed text-[#5E5952]">
            A visual look at the tacos, burritos, griddled quesadillas, craft cocktails, and warm
            evening room envisioned for El Camion Cantina.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {GALLERY_PHOTOS.map((photo, index) => (
            <article key={photo.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Inspect photo: ${photo.title}`}
                className="relative overflow-hidden rounded-sm bg-[#23201C] aspect-[4/3] w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B84A2E]"
              >
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#141311]/75 text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <div className="pt-3.5">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#B84A2E] mb-1">
                  {photo.category}
                </p>
                <h3 className="font-display text-lg font-medium text-[#1E1D1B]">
                  {photo.title}
                </h3>
                <p className="text-sm text-[#5E5952] mt-1 leading-relaxed">{photo.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
