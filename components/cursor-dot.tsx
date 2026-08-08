"use client";

import React, { useEffect, useRef } from "react";

export default function CursorDot() {
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dot = dotRef.current;
        if (!dot) return;

        // Position coordinates
        let mouseX = 0;
        let mouseY = 0;
        let dotX = 0;
        let dotY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("mousemove", handleMouseMove);

        // Smooth follow animation loop (lerp)
        const tick = () => {
            // Lerp formula: current + (target - current) * speed
            dotX += (mouseX - dotX) * 0.15;
            dotY += (mouseY - dotY) * 0.15;

            if (dot) {
                dot.style.left = `${dotX}px`;
                dot.style.top = `${dotY}px`;
            }

            requestAnimationFrame(tick);
        };

        const animationFrameId = requestAnimationFrame(tick);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
