"use client";

import React, { useEffect, useState } from "react";

export default function ProgressBar() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            setProgress(pct);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Trigger initial calculation

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div
            id="progress-bar"
            className="fixed top-0 left-0 z-9999 h-[4px] bg-linear-to-r from-[#A8741A] via-[#C8922A] to-[#E8C060] transition-[width] duration-75 ease-out pointer-events-none"
            style={{ 
                width: `${progress}%`,
                boxShadow: "0 0 12px rgba(200, 146, 42, 0.95), 0 0 30px rgba(200, 146, 42, 0.6)"
            }}
            aria-hidden="true"
        />
    );
}
