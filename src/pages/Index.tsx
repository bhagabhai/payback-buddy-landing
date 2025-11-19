import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Screenshots from "../components/Screenshots";
import Highlights from "../components/Highlights";
import FAQ from "../components/FAQ";
import DownloadCTA from "../components/DownloadCTA";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Screenshots />
      <Highlights />
      <FAQ />
      <DownloadCTA />
      <Footer />
    </div>
  );
};

export default Index;
