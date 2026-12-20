import BentoPromoSection from "./components/BentoPromoSection";
import BlogSection from "./components/BlogSection";
import CategoryStrip from "./components/CategoryStrip";
import CollectionBannerStrip from "./components/CollectionBannerStrip";
import EditorialPromoBanners from "./components/EditorialPromoBanners";
import EditorialShowcaseSection from "./components/EditorialShowcaseSection";
import FaqSection from "./components/FaqSection";
import FeaturedProductsSection from "./components/FeaturedProductsSection";
import HandcraftBannerSection from "./components/HandcraftBannerSection";
import HarmonyBannerSection from "./components/HarmonyBannerSection";
import HeroSection from "./components/HeroSection";
import NewLaunchItemsSection from "./components/NewLaunchItemsSection";
import NewsletterAndFooter from "./components/NewsletterAndFooter";
import PoojaAccessoriesSection from "./components/PoojaAccessoriesSection";
import Reveal from "./components/Reveal";
import RitualCategoriesSection from "./components/RitualCategoriesSection";
import RitualGallerySection from "./components/RitualGallerySection";
import ScrollToTopButton from "./components/ScrollToTopButton";
import ShopByCategorySection from "./components/ShopByCategorySection";
import SpecialDealsSection from "./components/SpecialDealsSection";
import TestimonialsSection from "./components/TestimonialsSection";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-[#F6FAFE] dark:bg-[#0B1120]">
      <HeroSection />
      <Reveal>
        <CollectionBannerStrip />
      </Reveal>
      <Reveal>
        <SpecialDealsSection />
      </Reveal>
      <Reveal>
        <CategoryStrip />
      </Reveal>
      <Reveal>
        <ShopByCategorySection />
      </Reveal>
      <Reveal>
        <FeaturedProductsSection />
      </Reveal>
      <Reveal>
        <EditorialPromoBanners />
      </Reveal>
      <Reveal>
        <PoojaAccessoriesSection />
      </Reveal>
      <Reveal>
        <BentoPromoSection />
      </Reveal>
      <Reveal>
        <NewLaunchItemsSection />
      </Reveal>
      <Reveal variant="zoom-in">
        <HarmonyBannerSection />
      </Reveal>
      <Reveal>
        <RitualGallerySection />
      </Reveal>
      <Reveal>
        <EditorialShowcaseSection />
      </Reveal>
      <Reveal>
        <FaqSection />
      </Reveal>
      <Reveal variant="zoom-in">
        <RitualCategoriesSection />
      </Reveal>
      <Reveal>
        <BlogSection />
      </Reveal>
      <Reveal variant="zoom-in">
        <HandcraftBannerSection />
      </Reveal>
      <Reveal>
        <TestimonialsSection />
      </Reveal>
      <Reveal variant="fade-in">
        <NewsletterAndFooter />
      </Reveal>
      <ScrollToTopButton />
    </main>
  );
}
