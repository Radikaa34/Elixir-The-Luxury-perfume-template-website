import StoreProvider from "@/components/Store";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EssenceSection from "@/components/EssenceSection";
import CollectionSection from "@/components/CollectionSection";
import FragranceNotesSection from "@/components/FragranceNotesSection";
import MakingSection from "@/components/MakingSection";
import MomentsSection from "@/components/MomentsSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <StoreProvider>
      <Navbar />
      <main>
        <HeroSection />
        <EssenceSection />
        <CollectionSection />
        <FragranceNotesSection />
        <MakingSection />
        <MomentsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </StoreProvider>
  );
}
