// src/pages/Home.jsx
import React from "react";
import HeroSection from "../component/HeroSection";
import AboutSection from "../component/AboutSection";
import VisiMisiCard from "../component/VisiMisiCard";
import Gallery from "../component/Gellery";
import BeritaSection from "../component/BeritaSection";
import CTASection from "../component/CTASection";
import Footer from "../component/Footer";

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <VisiMisiCard />
            <Gallery />
            <BeritaSection />
            <CTASection />
            <Footer />
        </>
    );
};

export default Home;
