"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PreviewVariant2() {
    return (
        <div className="bg-[#fbf9f5] text-[#1c1c1e] min-h-screen relative overflow-hidden font-sans">
            {/* Ambient subtle warm glows */}
            <div className="w-[500px] h-[500px] bg-[#ff6200]/5 blur-[120px] rounded-full top-[-10%] left-[-10%] absolute pointer-events-none"></div>
            <div className="w-[500px] h-[500px] bg-[#ff6200]/8 blur-[140px] rounded-full bottom-[10%] right-[-10%] absolute pointer-events-none"></div>

            {/* Top Back Nav */}
            <div className="fixed top-6 left-6 z-50">
                <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#1c1c1e] bg-white px-4 py-2 rounded border border-neutral-200 hover:border-[#ff6200] shadow-sm transition-all">
                    <ArrowLeft className="size-4 text-[#ff6200]" />
                    Назад на главную
                </Link>
            </div>

            {/* ① HERO — Вариант 2: Премиальный светлый минимализм */}
            <section className="relative overflow-hidden min-h-[90vh] flex items-center pt-24 border-b border-neutral-200/60">
                <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                            Вариант 2 · Премиальный светлый минимализм
                        </span>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-[#1c1c1e] mb-6">
                            Избавьтесь от <span className="text-[#ff6200]">панических атак и тревоги</span> 
                        </h1>
                        <p className="text-base text-neutral-600 leading-relaxed mb-8 max-w-xl">
                            Глубинная работа с подсознанием онлайн. Мы найдем и уберем причину, из-за которой ваше тело снова и снова включает сирену тревоги.
                        </p>
                        <div className="flex flex-wrap gap-4 items-center">
                            <button className="bg-[#ff6200] hover:bg-[#e05300] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-[2px] shadow-lg shadow-[#ff6200]/20 transition-all">
                                Записаться на диагностику
                            </button>
                            <span className="text-xs text-neutral-500 border-b border-neutral-300 pb-0.5">
                                Посмотреть примеры
                            </span>
                        </div>
                    </div>

                    <div className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-[4px] overflow-hidden border border-neutral-200 bg-white shadow-xl">
                        <Image
                            src="/assets/images/danil-hero-final.png"
                            alt="Данил Тимощенко"
                            fill
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </section>

            {/* ② СМЫСЛОВОЙ ЭКРАН 2: Чистая светлая эстетика с графитовой плашкой */}
            <section className="py-24 px-6 bg-[#fbf9f5] relative">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Главное осознание
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#1c1c1e]">
                        «Я всё понимаю умом, но тело продолжает <span className="text-[#ff6200]">тревожиться»</span>
                    </h2>
                    <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                        Почему годы самоанализа и успокоительных не убирают внутренний спазм? Дело не в вашей слабости.
                    </p>
                </div>

                {/* Темно-антрацитовая акцентная плашка на светлом фоне */}
                <div className="max-w-3xl mx-auto bg-[#1c1c1e] text-white p-8 md:p-12 rounded-[4px] shadow-xl border-l-4 border-[#ff6200]">
                    <div className="flex items-start gap-5">
                        <ShieldCheck className="size-10 text-[#ff6200] flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-extrabold text-xl mb-3 text-white">Ваша психика и тело полностью исправны</h3>
                            <p className="text-sm md:text-base leading-relaxed text-neutral-300">
                                Ваша психика и тело работают правильно, защищая вас от старой эмоциональной боли. Произошел сбой в подсознательной программе выживания. Мы найдем точку разлада и отключим эту реакцию.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
