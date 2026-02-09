import { useState, useCallback } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!loading && (
        <div className="min-h-screen bg-[#0a0a0a]">
          <Navbar />
          <HeroSection />
          <PortfolioSection />
          <AboutSection />
          <ServicesSection />
          <ContactSection />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
