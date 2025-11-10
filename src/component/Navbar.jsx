import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className="navbar">
            <div className="nav-logo">
                SMK<span>TELESANDI</span>
            </div>

            <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                <a href="#Hero" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#About" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#VisiMisi" onClick={() => setMenuOpen(false)}>Visi & Misi</a>
                <a href="#Berita" onClick={() => setMenuOpen(false)}>Berita</a>
                <li>
                    <a
                        href="#kontak"
                        className="nav-link"
                        onClick={(e) => {
                            e.preventDefault();
                            setPage("Contact");
                            setMenuOpen(false);
                        }}
                    >
                        Kontak
                    </a>
                </li>

            </div>

            <div
                className={`hamburger ${menuOpen ? "active" : ""}`}
                onClick={toggleMenu}
            >
                <span></span><span></span><span></span>
            </div>
        </nav>
    );
};

export default Navbar;
