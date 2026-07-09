import Navbar from "./components/common/Navbar";
import AboutPreview from "./components/home/AboutPreview";
import HeroSection from "./components/home/HeroSection";
import ServicesPreview from "./components/home/ServicesPreview";
import PropertiesPreview from "./components/home/PropertiesPreview";
import Footer from "./components/common/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <PropertiesPreview />
      <Footer />
    </>
  );
}

export default App;