"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#0f172a] border-t border-[#334155] py-12 px-[6%] flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            <div>
                <div className="font-bold text-[1.1rem] text-white tracking-tight">
                    Данил <span className="text-[#ff6200]">·</span> Тимощенко
                </div>
                <div className="text-[12px] text-[#94a3b8] mt-1.5 font-sans">
                    Психолог-гипнотерапевт · Панические атаки и тревожные расстройства
                </div>
            </div>

            {/* Legal Documents Links */}
            <div className="flex flex-wrap gap-6 text-[12px] text-[#94a3b8]">
                <Link href="/privacy" className="hover:text-[#ff6200] transition-colors">
                    Политика конфиденциальности
                </Link>
                <Link href="/personal-data" className="hover:text-[#ff6200] transition-colors">
                    Обработка персональных данных
                </Link>
                <Link href="/offer" className="hover:text-[#ff6200] transition-colors">
                    Публичная оферта
                </Link>
            </div>

            <div className="text-[12px] text-neutral-600 text-center md:text-right font-sans leading-relaxed">
                © 2025–2026 Тимощенко Д.Ю. ИНН 616617019502<br />
                Не является медицинским вмешательством или медицинской услугой.
            </div>
        </footer>
    );
}
