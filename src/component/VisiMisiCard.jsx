import React from "react";
import "./VisiMisiCard.css";

const VisiMisiCard = () => {
    return (
        <section className="visi-misi-section">
            <h2 className="section-title">Visi & Misi Sekolah</h2>

            <div className="card-container">
                {/* Card VISI */}
                <div className="card visi">
                    <h3>VISI</h3>
                    <p>
                        “Menjadi sekolah yang bermutu dan unggul dalam ilmu pengetahuan dan
                        teknologi informasi berdasarkan iman dan taqwa, berkarakter bangsa,
                        serta berbudaya lingkungan.”
                    </p>
                </div>

                {/* Card MISI */}
                <div className="card misi">
                    <h3>MISI</h3>
                    <ul>
                        <li>Menyelenggarakan pendidikan di bidang teknologi telekomunikasi dan informasi</li>
                        <li>Mengembangkan kurikulum yang mendukung kebutuhan pengguna lulusan</li>
                        <li>Menciptakan suasana akademis yang dilandasi iman dan taqwa</li>
                        <li>Menghasilkan lulusan yang berkarakter bangsa dan berbudaya lingkungan.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default VisiMisiCard;
