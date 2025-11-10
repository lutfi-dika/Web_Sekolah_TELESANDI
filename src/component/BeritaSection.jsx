import React from "react";
import "./BeritaSection.css";

const beritaData = [
    {
        id: 1,
        title: "Upacara Hari Pahlawan di Sekolah",
        date: "10 November 2025",
        description:
            "Dalam rangka memperingati Hari Pahlawan, sekolah mengadakan upacara bendera dan kegiatan refleksi semangat juang.",
        image: "./assets/berita1.jpg",
    },
    {
        id: 2,
        title: "Pengumuman Libur Akhir Semester",
        date: "15 Desember 2025",
        description:
            "Libur semester dimulai pada tanggal 20 Desember 2025 hingga 5 Januari 2026. Kegiatan belajar mengajar dimulai kembali pada 6 Januari.",
        image: "./assets/berita2.jpg",
    },
    {
        id: 3,
        title: "Lomba Kebersihan Kelas 2025",
        date: "5 November 2025",
        description:
            "Setiap kelas diharapkan berpartisipasi aktif dalam lomba kebersihan kelas untuk menciptakan lingkungan belajar yang nyaman dan sehat.",
        image: "./assets/berita3.jpg",
    },
];

const BeritaSection = () => {
    return (
        <section className="berita-section">
            <div className="berita-container">
                <h2 className="berita-title">📰 Berita & Pengumuman</h2>

                <div className="berita-grid">
                    {beritaData.map((item) => (
                        <div key={item.id} className="berita-card">
                            <img src={item.image} alt={item.title} className="berita-img" />
                            <div className="berita-content">
                                <h3>{item.title}</h3>
                                <p className="berita-date">{item.date}</p>
                                <p className="berita-desc">{item.description}</p>
                                <button className="berita-btn">Baca Selengkapnya</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BeritaSection;
