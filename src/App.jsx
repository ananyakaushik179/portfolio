
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";

import GallerySection from "@/components/home/GallerySection";
import NewsletterSection from "@/components/home/NewsletterSection";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdfbf7]">
      <Preloader />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}

export default App;
