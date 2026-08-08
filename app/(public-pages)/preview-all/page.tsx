"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";

export default function PreviewAllThemes() {
    const [activeTheme, setActiveTheme] = useState<number>(0);

    const themes = [
        {
            id: 0,
            name: "1. Сливовый Графит + Крем",
            bg: "#0e0b14",
            cardBg: "#1a1424",
            accentCardBg: "#f4f1ee",
            accentCardText: "#0e0b14",
            text: "#f0e8d8",
            mutedText: "#f0e8d8/75",
            accent: "#c8922a",
            accentHover: "#b08d57",
            border: "#2a2238",
            btnText: "#0e0b14",
            btnBg: "linear-gradient(135deg, #d4a833 0%, #c8922a 100%)",
            glow: "bg-[#c8922a]/10"
        },
        {
            id: 1,
            name: "2. Тёмный Изумруд + Шалфей",
            bg: "#121a17",
            cardBg: "#1d2824",
            accentCardBg: "#e8edea",
            accentCardText: "#121a17",
            text: "#e2ece9",
            mutedText: "#b0c4be",
            accent: "#7f9a83",
            accentHover: "#6b856f",
            border: "#263630",
            btnText: "#121a17",
            btnBg: "linear-gradient(135deg, #8ba88f 0%, #7f9a83 100%)",
            glow: "bg-[#7f9a83]/15"
        },
        {
            id: 2,
            name: "3. Полуночный Морской Navy",
            bg: "#0f172a",
            cardBg: "#1e293b",
            accentCardBg: "#f1f5f9",
            accentCardText: "#0f172a",
            text: "#f8fafc",
            mutedText: "#94a3b8",
            accent: "#ff6200",
            accentHover: "#e05300",
            border: "#334155",
            btnText: "#ffffff",
            btnBg: "linear-gradient(135deg, #ff6200 0%, #d95300 100%)",
            glow: "bg-[#ff6200]/15"
        },
        {
            id: 3,
            name: "4. Древесный Уголь + Охра",
            bg: "#1c1c1c",
            cardBg: "#282422",
            accentCardBg: "#f7f4ee",
            accentCardText: "#1c1c1c",
            text: "#f5e8d8",
            mutedText: "#c4b8a9",
            accent: "#daa520",
            accentHover: "#b8860b",
            border: "#3d3632",
            btnText: "#1c1c1c",
            btnBg: "linear-gradient(135deg, #e5b32b 0%, #daa520 100%)",
            glow: "bg-[#daa520]/15"
        },
        {
            id: 4,
            name: "5. Премиальный Светлый Минимализм",
            bg: "#fbf9f5",
            cardBg: "#ffffff",
            accentCardBg: "#1c1c1e",
            accentCardText: "#ffffff",
            text: "#1c1c1e",
            mutedText: "#666666",
            accent: "#ff6200",
            accentHover: "#e05300",
            border: "#e5e0d8",
            btnText: "#ffffff",
            btnBg: "linear-gradient(135deg, #ff6200 0%, #d95300 100%)",
            glow: "bg-[#ff6200]/10"
        }
    ];

    const theme = themes[activeTheme];

    return (
        <div 
            style={{ backgroundColor: theme.bg, color: theme.id === 4 ? "#1c1c1e" : "#ffffff" }}
            className="min-h-screen relative transition-colors duration-500 font-sans pb-24"
        >
            {/* STICKY THEME SWITCHER BAR */}
            <div className="sticky top-0 z-50 bg-[#000000]/80 backdrop-blur-md border-b border-neutral-800 p-4">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center gap-1">
                            <ArrowLeft className="size-3.5" />
                            На главную
                        </Link>
                        <span className="text-neutral-600">|</span>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#ff6200]">
                            <Sparkles className="size-4" />
                            Интерактивный переключатель тем:
                        </div>
                    </div>

                    {/* Theme Buttons */}
                    <div className="flex flex-wrap gap-2 justify-center">
                        {themes.map((t, idx) => (
                            <button
                                key={t.id}
                                onClick={() => setActiveTheme(idx)}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] transition-all cursor-pointer ${
                                    activeTheme === idx 
                                        ? "bg-[#ff6200] text-white shadow-lg" 
                                        : "bg-neutral-800/80 text-neutral-300 hover:bg-neutral-700"
                                }`}
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Ambient glow */}
            <div className={`w-[500px] h-[500px] ${theme.glow} blur-[140px] rounded-full top-[10%] left-[-10%] absolute pointer-events-none transition-all duration-500`} />

            {/* HERO SECTION DEMO */}
            <section className="relative overflow-hidden min-h-[85vh] flex items-center pt-16 border-b" style={{ borderColor: theme.border }}>
                <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span style={{ color: theme.accent }} className="font-semibold text-xs uppercase tracking-widest block mb-4">
                            Данил Тимощенко · Практическая гипнотерапия
                        </span>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
                            Избавьтесь от <span style={{ color: theme.accent }} className="italic">панических атак и тревоги</span> 
                        </h1>
                        <p className="text-base leading-relaxed mb-8 max-w-xl opacity-85">
                            Глубинная работа с подсознанием онлайн из любой точки мира. Даже если другие методы не помогли — мы найдем и уберем причину телесного спазма.
                        </p>
                        <div className="flex flex-wrap gap-4 items-center">
                            <button 
                                style={{ background: theme.btnBg, color: theme.btnText }} 
                                className="font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-[2px] shadow-lg hover:opacity-95 transition-all cursor-pointer"
                            >
                                Записаться на диагностику
                            </button>
                            <span style={{ color: theme.accent, borderColor: `${theme.accent}60` }} className="text-xs border-b pb-0.5 cursor-pointer">
                                Форматы работы
                            </span>
                        </div>
                    </div>

                    <div className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-[4px] overflow-hidden shadow-2xl border" style={{ borderColor: theme.border, backgroundColor: theme.cardBg }}>
                        <Image
                            src="/assets/images/danil-hero-final.png"
                            alt="Данил Тимощенко"
                            fill
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </section>

            {/* MAIN INSIGHT SECTION DEMO */}
            <section className="py-24 px-6 relative border-b" style={{ borderColor: theme.border }}>
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span style={{ color: theme.accent }} className="font-semibold text-xs uppercase tracking-widest block mb-4">
                        Главное осознание
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        «Я всё понимаю умом, но тело продолжает <span style={{ color: theme.accent }}>тревожиться»</span>
                    </h2>
                    <p className="text-sm md:text-base leading-relaxed max-w-2xl mx-auto opacity-75">
                        Почему годы самоанализа и успокоительных не убирают внутренний спазм? Дело не в вашей слабости.
                    </p>
                </div>

                {/* ACCENT CARD DEMO */}
                <div 
                    style={{ backgroundColor: theme.accentCardBg, color: theme.accentCardText, borderColor: theme.accent }}
                    className="max-w-3xl mx-auto p-8 md:p-12 rounded-[4px] shadow-2xl border-l-4 transition-all duration-300"
                >
                    <div className="flex items-start gap-5">
                        <ShieldCheck style={{ color: theme.accent }} className="size-10 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-extrabold text-xl mb-3">Ваша психика и тело полностью исправны</h3>
                            <p className="text-sm md:text-base leading-relaxed opacity-90">
                                Ваша психика и тело работают правильно, защищая вас от старой эмоциональной боли. Произошел сбой в подсознательной программе выживания. Мы найдем точку разлада и отключим эту реакцию.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CARDS GRID DEMO (3 CARDS) */}
            <section className="py-24 px-6 max-w-6xl mx-auto">
                <div className="max-w-3xl mb-12">
                    <span style={{ color: theme.accent }} className="font-semibold text-xs uppercase tracking-widest block mb-4">
                        Пример карточек
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold mb-3">
                        Как смотрятся <span>карточки в этом дизайне</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div 
                        style={{ backgroundColor: theme.cardBg, borderColor: theme.border }} 
                        className="p-6 rounded-[4px] border shadow-md transition-all duration-300 hover:-translate-y-1"
                    >
                        <div style={{ color: theme.accent }} className="text-xs font-bold uppercase mb-4">Пример 01</div>
                        <h3 className="text-lg font-bold mb-2">Ночные приступы</h3>
                        <p className="text-xs opacity-75 leading-relaxed">
                            Страшно закрывать глаза, прислушиваетесь к сердцу, и одна мысль запускает тревожную волну.
                        </p>
                    </div>

                    <div 
                        style={{ backgroundColor: theme.cardBg, borderColor: theme.border }} 
                        className="p-6 rounded-[4px] border shadow-md transition-all duration-300 hover:-translate-y-1"
                    >
                        <div style={{ color: theme.accent }} className="text-xs font-bold uppercase mb-4">Пример 02</div>
                        <h3 className="text-lg font-bold mb-2">Жизнь в ожидании</h3>
                        <p className="text-xs opacity-75 leading-relaxed">
                            Боитесь оставаться одни дома или ездить в транспорте, постоянный поиск где находится выход.
                        </p>
                    </div>

                    <div 
                        style={{ backgroundColor: theme.cardBg, borderColor: theme.border }} 
                        className="p-6 rounded-[4px] border shadow-md transition-all duration-300 hover:-translate-y-1"
                    >
                        <div style={{ color: theme.accent }} className="text-xs font-bold uppercase mb-4">Пример 03</div>
                        <h3 className="text-lg font-bold mb-2">Замеры пульса 24/7</h3>
                        <p className="text-xs opacity-75 leading-relaxed">
                            Постоянная проверка своего состояния и удушье, из-за которого кажется, что произойдет приступ.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
