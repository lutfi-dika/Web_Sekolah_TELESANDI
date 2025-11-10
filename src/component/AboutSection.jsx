// AboutSection.js

import React from "react";
import "./AboutSection.css";
import aboutImage from "./images.png";

const AboutSection = () => {
    return (
        <section className="about-section">
            <div className="about-content">
                <div className="about-image">
                    <img src={aboutImage} alt="Tentang Kami" />
                </div>
                <div className="about-text">
                    <h2>Tentang Kami</h2>
                    <p>
                        SMK Telekomunikasi Telesandi Bekasi didirikan pada tahun 2008 oleh
                        Yayasan Global Jaya Mandiri dengan tujuan menyediakan pendidikan kejuruan
                        berkualitas di bidang teknologi informasi dan telekomunikasi. Sekolah ini
                        berlokasi di Jalan KH. Mochammad, Mekarsari, Tambun Selatan, Bekasi, Jawa
                        Barat.

                    </p>
                    <p>
                        Dengan fasilitas yang memadai seperti laboratorium komputer, studio multimedia, dan peralatan telekomunikasi 
                        modern, sekolah ini berkomitmen menghasilkan lulusan yang kompeten dan siap bersaing di dunia kerja.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;