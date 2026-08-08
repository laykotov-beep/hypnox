"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PreviewVariant1() {
    return (
        <div className="bg-[#0e0b14] text-[#f0e8d8] min-h-screen relative overflow-hidden font-sans">
            {/* Ambient glows (Soft plum and amber) */}
            <div className="w-[500px] h-[500px] bg-[#c8922a]/10 blur-[120px] rounded-full top-[-10%] left-[-10%] absolute pointer-events-none"></div>
            <div className="w-[500px] h-[500px] bg-[#ff6200]/10 blur-[120px] rounded-full bottom-[10%] right-[-10%] absolute pointer-events-none"></div>

            {/* Top Back Nav */}
            <div className="fixed top-6 left-6 z-50">
                <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#c8922a] bg-[#1a1424] px-4 py-2 rounded border border-[#c8922a]/30 hover:border-[#c8922a] transition-all">
                    <ArrowLeft className="size-4" />
                    Назад на главную
                </Link>
            </div>

            {/* ① HERO — Вариант 1: Сливово-графитовый престиж */}
            <section className="relative overflow-hidden min-h-[90vh] flex items-center pt-24 border-b border-[#2a2238]">
                <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[#c8922a] font-semibold text-xs uppercase tracking-widest block mb-4">
                            Вариант 1 · Сливово-графитовый престиж
                        </span>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
                            Избавьтесь от <span className="text-[#c8922a] italic">панических атак и тревоги</span> 
                        </h1>
                        <p className="text-base text-[#f0e8d8]/80 leading-relaxed mb-8 max-w-xl">
                            Глубинная работа с подсознанием онлайн. Мы найдем и отпишем причину, из-за которой ваше тело снова и снова включает сирену тревоги.
                        </p>
                        <div className="flex flex-wrap gap-4 items-center">
                            <button className="bg-gradient-to-r from-[#d4a833] to-[#c8922a] text-[#0e0b14] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-[2px] shadow-lg hover:opacity-95 transition-all">
                                Записаться на диагностику
                            </button>
                            <span className="text-xs text-[#c8922a] border-b border-[#c8922a]/40 pb-0.5">
                                Посмотреть демо
                            </span>
                        </div>
                    </div>

                    <div className="relative aspect-[4/5] max-w-md mx-auto w-full rounded-[4px] overflow-hidden border border-[#2a2238] bg-[#161220]">
                        <Image
                            src="/assets/images/danil-hero-final.png"
                            alt="Данил Тимощенко"
                            fill
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </section>

            {/* ② СМЫСЛОВОЙ ЭКРАН 2: Светлые контрастные карточки на глубоком графитовом фоне */}
            <section className="py-24 px-6 bg-[#0e0b14] relative">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="text-[#c8922a] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Главное осознание
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        «Я всё понимаю умом, но тело продолжает <span className="text-[#c8922a]">тревожиться»</span>
                    </h2>
                    <p className="text-[#f0e8d8]/75 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                        Почему годы самоанализа и успокоительных не убирают внутренний спазм? Дело не в вашей слабости.
                    </p>
                </div>

                {/* Светлая контрастная карточка (Крем на темном) */}
                <div className="max-w-3xl mx-auto bg-[#f4f1ee] text-[#1a1424] p-8 md:p-12 rounded-[4px] shadow-2xl border-l-4 border-[#c8922a]">
                    <div className="flex items-start gap-5">
                        <ShieldCheck className="size-10 text-[#c8922a] flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-extrabold text-xl mb-3 text-[#0e0b14]">Ваша психика и тело полностью исправны</h3>
                            <p className="text-sm md:text-base leading-relaxed text-[#2a2238]">
                                Ваша психика и тело работают правильно, защищая вас от старой эмоциональной боли. Произошел сбой в подсознательной программе выживания. Мы найдем точку разлада и отключим эту реакцию.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
