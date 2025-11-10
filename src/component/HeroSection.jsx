import React, { useEffect, useRef } from "react";
import "./HeroSection.css";
import backgroundImg from "../assets/unnamed.jpg"; // ✅ path ke assets

const HeroSection = () => {
    const bgRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            if (bgRef.current) {
                bgRef.current.style.transform = `translateY(${scrollY * 0.4}px)`; // efek parallax
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className="hero-section">
            {/* Background Parallax */}
            <div
                ref={bgRef}
                className="hero-bg"
                style={{ backgroundImage: `url(${backgroundImg})` }}
            ></div>

            {/* Overlay */}
            <div className="hero-overlay"></div>

            {/* Konten */}
            <div className="hero-content">
                <h1 className="hero-title">
                    Selamat Datang di <span>SMK TELEKOMUNIKASI TELESANDI BEKASI</span>
                </h1>
                <p className="hero-subtitle">
                    WE ARE NOT THE BEST BUT WE WANT TO BE EXCELLENT
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
