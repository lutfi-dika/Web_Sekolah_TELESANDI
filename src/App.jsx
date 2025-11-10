import React from "react";
import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection";
import AboutSection from "./component/AboutSection";
import VisiMisiCard from "./component/VisiMisiCard";
import Gallery from "./component/Gellery";
import BeritaSection from "./component/BeritaSection";
import Contact from "./component/Contact";
import CTASection from "./component/CTASection";
import Footer from "./component/Footer";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />

      <div id="Hero">
        <HeroSection />
      </div>

      <div id="About">
        <AboutSection />
      </div>

      <div id="VisiMisi">
        <VisiMisiCard />
      </div>

      <div id="Gallery">
        <Gallery />
      </div>

      <div id="Berita">
        <BeritaSection />
      </div>
      <Contact />
      <CTASection />
      <Footer />
    </>
  );
};

export default App;
