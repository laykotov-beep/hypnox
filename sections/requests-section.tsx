"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HelpCircleIcon, ChevronDownIcon } from "lucide-react";

export default function RequestsSection() {
    const [disclaimerOpen, setDisclaimerOpen] = useState(false);

    const items = [
        {
            title: "Непринятие себя",
            desc: "ощущение собственной неполноценности, поломанности, дефектности.",
        },
        {
            title: "Низкая самооценка",
            desc: "неуверенность, обесценивание, самокритика. Страх ошибок, неудач и чужих оценок.",
        },
        {
            title: "Стеснительность и мягкость",
            desc: "страх говорить «нет», конфликтовать, отстаивать границы, задвигание своих желаний.",
        },
        {
            title: "Страх продвигать себя",
            desc: "боязнь выступать, проявляться в жизни, вести соцсети, продавать свои услуги.",
        },
        {
            title: "Деструктивные паттерны",
            desc: "повторяющиеся сценарии в отношениях с партнёром, родственниками или друзьями.",
        },
        {
            title: "Негативные эмоции",
            desc: "тревожность, страх, злость, обида, вина, стыд, одиночество, чувство бессилия.",
        },
        {
            title: "Запрет на успех",
            desc: "ограничивающие установки о деньгах, синдром самозванца, страх больших доходов.",
        },
        {
            title: "Саботирование действий",
            desc: "«хочу, но не делаю / делаю, хотя не хочу», прокрастинация и внутреннее сопротивление.",
        },
    ];

    return (
        <section className="py-24 bg-[#FFFBF5] relative overflow-hidden" id="requests">
            {/* Background decorative styling */}
            <div className="absolute right-0 top-1/4 -z-50 size-96 bg-amber-100 blur-[150px] opacity-20"></div>

            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full mb-4">
                        <HelpCircleIcon className="size-3.5" />
                        С чем я работаю
                    </span>
                    <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
                        Основные запросы, с которыми <br />
                        <span className="font-serif italic font-normal text-emerald-700">обращаются чаще всего:</span>
                    </h2>
                </div>

                {/* Grid with central floating orb */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-16">
                    {/* Left Column (Cards 1-4) */}
                    <div className="space-y-6">
                        {items.slice(0, 4).map((item, idx) => (
                            <div 
                                key={idx} 
                                className="bg-white border border-neutral-200/60 rounded-2xl p-5 hover:shadow-md transition-all duration-300 group"
                            >
                                <h3 className="font-semibold text-neutral-900 text-base mb-1.5 group-hover:text-emerald-700 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Center Column (Orb) */}
                    <div className="flex justify-center py-8 lg:py-0">
                        <div className="relative size-64 sm:size-80 lg:size-96 flex items-center justify-center">
                            {/* Outer animated rings */}
                            <div className="absolute inset-0 border border-emerald-600/10 rounded-full animate-ping [animation-duration:8s]" />
                            <div className="absolute inset-8 border border-amber-600/5 rounded-full animate-pulse" />
                            
                            <Image 
                                src="/assets/images/requests-orb.png" 
                                alt="Клубок подсознания"
                                width={400}
                                height={400}
                                priority
                                className="size-56 sm:size-72 lg:size-80 object-contain drop-shadow-2xl animate-bounce [animation-duration:6s] [animation-timing-function:ease-in-out]"
                            />
                        </div>
                    </div>

                    {/* Right Column (Cards 5-8) */}
                    <div className="space-y-6">
                        {items.slice(4, 8).map((item, idx) => (
                            <div 
                                key={idx} 
                                className="bg-white border border-neutral-200/60 rounded-2xl p-5 hover:shadow-md transition-all duration-300 group"
                            >
                                <h3 className="font-semibold text-neutral-900 text-base mb-1.5 group-hover:text-emerald-700 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Disclaimer Accordion */}
                <div className="max-w-3xl mx-auto border border-amber-200/60 bg-amber-50/20 rounded-2xl overflow-hidden shadow-xs">
                    <button 
                        onClick={() => setDisclaimerOpen(!disclaimerOpen)}
                        className="w-full flex items-center justify-between p-5 text-left font-medium text-amber-900 text-sm md:text-base hover:bg-amber-50/40 transition-colors cursor-pointer"
                    >
                        <span className="flex items-center gap-3">
                            <span className="size-5 rounded-full bg-amber-800 text-white font-bold text-xs flex items-center justify-center shrink-0">!</span>
                            <span>Я не оказываю медицинских услуг и не работаю с...</span>
                        </span>
                        <ChevronDownIcon className={`size-5 text-amber-700 transition-transform ${disclaimerOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <div className={`transition-all duration-300 ease-in-out ${disclaimerOpen ? 'max-h-120 border-t border-amber-200/40' : 'max-h-0'}`}>
                        <div className="p-6 space-y-4 text-xs md:text-sm text-neutral-700">
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Лицами до 20, от 50 лет и беременными.</li>
                                <li>Психиатрическими диагнозами и расстройствами личности.</li>
                                <li>Теми, кто находится на активной медикаментозной терапии (антидепрессанты и др.).</li>
                                <li>Физическими патологиями / чистой психосоматикой.</li>
                                <li>Тяжёлыми химическими зависимостями.</li>
                                <li>Прошлыми жизнями и эзотерикой.</li>
                                <li>Также не рекомендуется совмещать проработки с другими видами активной психотерапии.</li>
                            </ul>
                            
                            <p className="pt-3 border-t border-amber-200/40 text-xs italic text-neutral-500">
                                * Примечание: в практике есть кейсы, когда у клиентов уходят зависимости или психосоматика, но это всегда косвенный результат освобождения подсознания от деструктивных эмоций, а не прямая цель терапии.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
