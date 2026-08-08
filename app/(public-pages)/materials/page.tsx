"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Download } from "lucide-react";

export default function MaterialsPage() {
    const materials = [
        {
            title: "Гайд: Какие анализы сдать перед визитом к психологу",
            description: "Симптомы панических атак часто путают с дефицитом железа, сбоями щитовидной железы или нехваткой витаминов. Этот список поможет исключить чисто физиологические сбои перед работой с подсознанием.",
            ctaText: "Получить чек-лист в Telegram",
            link: `https://t.me/Timotheos_D?text=${encodeURIComponent("хочу получить анализы до психолога")}`,
            icon: Download
        },
        {
            title: "Разбор: Почему тело включает сирену тревоги",
            description: "Короткая инструкция о том, как устроен механизм паники в теле, почему врачи говорят 'вы здоровы', и как перестать бояться собственного пульса и дыхания.",
            ctaText: "Читать разбор бесплатно",
            link: "/osoznannost",
            icon: BookOpen
        }
    ];

    return (
        <div className="bg-[#0f172a] text-white min-h-screen pt-32 pb-24 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="orange-glow top-[5%] left-[-20%] opacity-40 absolute"></div>
            <div className="orange-glow bottom-[10%] right-[-20%] opacity-30 absolute"></div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                {/* Back button */}
                <div className="mb-10">
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 text-sm text-[#ff6200] hover:text-[#e05300] font-medium transition-colors"
                    >
                        <ArrowLeft className="size-4" />
                        На главную
                    </Link>
                </div>

                <div className="max-w-2xl mb-12">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Лид-магниты и гайды
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Полезные <span>материалы</span>
                    </h1>
                    <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed">
                        Скачивайте практические материалы, которые помогут понять, как работают панические атаки и как вернуть контроль над своим телом.
                    </p>
                </div>

                {/* Materials List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {materials.map((mat, idx) => {
                        const Icon = mat.icon;
                        const isExternal = mat.link.startsWith("http");
                        return (
                            <div 
                                key={idx} 
                                className="outline-card flex flex-col justify-between border-[#334155] bg-[#1e293b]/90 rounded-[4px] p-8 hover:border-[#ff6200]/40 transition-all duration-300 relative overflow-hidden"
                            >
                                <div>
                                    <div className="size-12 rounded-[4px] bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center text-[#ff6200] mb-6">
                                        <Icon className="size-6" />
                                    </div>
                                    <h3 className="text-lg font-bold mb-3">{mat.title}</h3>
                                    <p className="text-[#94a3b8] text-sm leading-relaxed mb-8">
                                        {mat.description}
                                    </p>
                                </div>
                                
                                <div>
                                    {isExternal ? (
                                        <a 
                                            href={mat.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-orange w-full text-center flex items-center justify-center gap-2"
                                        >
                                            <span>{mat.ctaText}</span>
                                            <span>→</span>
                                        </a>
                                    ) : (
                                        <Link 
                                            href={mat.link}
                                            className="btn-outline w-full text-center flex items-center justify-center gap-2"
                                        >
                                            <span>{mat.ctaText}</span>
                                            <span>→</span>
                                        </Link>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Diagnostic Session CTA */}
                <div className="mt-16 outline-card border-[#ff6200]/30 text-center py-10 bg-[#1e293b]/50 rounded-[4px]">
                    <h2 className="text-2xl font-bold mb-2">
                        Исключили проблемы с телом, но паника осталась?
                    </h2>
                    <p className="text-[#94a3b8] text-sm max-w-md mx-auto mb-6">
                        Запишитесь на бесплатную диагностику (45 минут в Zoom), и мы найдем истинный корень вашей тревоги.
                    </p>
                    <button className="btn-orange open-modal-btn cursor-pointer">
                        Записаться на диагностику
                    </button>
                </div>
            </div>
        </div>
    );
}
