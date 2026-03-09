import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/ui/HeroSection";
import TenderSection from "@/components/tender/TenderSection";
import NewsSection from "@/components/ui/NewsSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Top bar: Logo + Sign Up */}
      <Header />

      {/* Sticky nav with search */}
      <Navbar />

      {/* Hero: heading + stats */}
      <HeroSection />

      {/* Latest Tenders table */}
      <TenderSection />

      {/* News & Events */}
      <NewsSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
