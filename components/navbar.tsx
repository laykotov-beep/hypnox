"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        if (!menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    };

    const closeMenu = () => {
        setMenuOpen(false);
        document.body.style.overflow = "";
    };

    return (
        <>
            <nav id="nav" className={scrolled ? "scrolled" : ""}>
                <Link href="/" className="nav-logo" onClick={closeMenu}>
                    Данил <span>·</span> Тимощенко
                </Link>
                <div className="nav-links">
                    <a href="/#recog">Проблемы</a>
                    <a href="/#formats">Стоимость</a>
                    <Link href="/reviews">Отзывы</Link>
                    <Link href="/rules">Правила</Link>
                    <Link href="/materials">Материалы</Link>
                    <a href="/#contacts">Контакты</a>
                    <button className="nav-cta open-modal-btn cursor-pointer">
                        Записаться
                    </button>
                </div>
                <div className="hamburger" onClick={toggleMenu}>
                    <span />
                    <span />
                    <span />
                </div>
            </nav>

            <div className={`mobile-menu ${menuOpen ? "open" : ""}`} id="mobileMenu">
                <button className="mobile-close" onClick={toggleMenu}>
                    ×
                </button>
                <a href="/#recog" onClick={closeMenu}>
                    Проблемы
                </a>
                <a href="/#formats" onClick={closeMenu}>
                    Стоимость
                </a>
                <Link href="/reviews" onClick={closeMenu}>
                    Отзывы
                </Link>
                <Link href="/rules" onClick={closeMenu}>
                    Правила
                </Link>
                <Link href="/materials" onClick={closeMenu}>
                    Материалы
                </Link>
                <a href="/#contacts" onClick={closeMenu}>
                    Контакты
                </a>
                <button 
                    onClick={closeMenu}
                    className="open-modal-btn text-[#ff6200] text-[28px] font-bold bg-transparent border-none cursor-pointer"
                >
                    Записаться →
                </button>
            </div>
        </>
    );
}
