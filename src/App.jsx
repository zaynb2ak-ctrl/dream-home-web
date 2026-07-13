import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import AboutPreview from "./components/home/AboutPreview";
import HeroSection from "./components/home/HeroSection";
import ServicesPreview from "./components/home/ServicesPreview";
import PropertiesPreview from "./components/home/PropertiesPreview";
import Footer from "./components/common/Footer";
import ScrollToTop from "./components/common/ScrollToTop";

import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
function HomePage() {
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/property/:id" element={<PropertyDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;