import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationsSection } from './components/ReservationsSection';
import { StorySection } from './components/StorySection';
import { VisitUsSection } from './components/VisitUsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1D1B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-3 focus:left-3 focus:px-4 focus:py-2 focus:bg-[#183026] focus:text-[#FAF7F2] focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <StorySection />
        <MenuSection />
        <GallerySection />
        <VisitUsSection />
        <ReservationsSection />
      </main>

      <Footer />
    </div>
  );
}
