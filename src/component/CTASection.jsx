import React from "react";
import "./CTASection.css";

const CTASection = () => {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <h2 className="cta-title">
                    Bergabunglah Bersama Kami Sekarang! 
                </h2>
                <p className="cta-text">
                    Mari wujudkan masa depan yang cerah bersama lingkungan belajar yang
                    unggul, kreatif, dan inspiratif.
                </p>
                <div className="cta-buttons">
                    <button className="cta-btn primary">Daftar Sekarang</button>
                    <button className="cta-btn secondary">Hubungi Kami</button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
