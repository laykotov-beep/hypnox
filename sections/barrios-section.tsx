"use client";

import React, { useEffect, useState } from "react";
import { CircleAlertIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";

export default function BarriosSection() {
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setAnimated(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const stats = [
        {
            label: "Психоанализ",
            success: 38,
            sessions: "после 600 сессий",
            featured: false,
        },
        {
            label: "Поведенческая терапия (КПТ)",
            success: 72,
            sessions: "после 22 сессий",
            featured: false,
        },
        {
            label: "Работа на уровне подсознания",
            success: 93,
            sessions: "всего после 6 сессий",
            featured: true,
        },
    ];

    return (
        <section className="py-24 bg-[#FFFBF5] relative overflow-hidden" id="why-therapy">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full mb-4">
                        <CircleAlertIcon className="size-3.5" />
                        Почему терапия не работает?
                    </span>
                    <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
                        Если прошлые попытки не дали результата — <br />
                        <span className="font-serif italic font-normal text-emerald-700">это не ваша вина</span>
                    </h2>
                    <p className="text-neutral-500 text-sm md:text-base mt-4 max-w-xl mx-auto">
                        Большинство методов работают на уровне сознания, пытаясь срезать «листья» проблемы. Мы же заходим в подсознание и устраняем сам корень.
                    </p>
                </div>

                {/* Explanation text */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-neutral-700 text-sm md:text-base leading-relaxed mb-16">
                    <div className="space-y-4">
                        <p>
                            Сколько энергии уходит на недовольство собой? Сколько сил сгорает в тревоге, сомнениях и страхах каждый день?
                        </p>
                        <p>
                            Попытки убедить себя мыслить «позитивно» или подавить страх волей не работают в критический момент, потому что <strong className="font-semibold text-neutral-900">корень проблемы лежит в подсознании</strong>.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <p>
                            Твое представление о себе (например, «я дефектный» или «я в опасности») заложено глубоко. Именно из этого корня вырастают автоматические мысли, паника и блоки.
                        </p>
                        <p>
                            Только устранив корневую ошибку в подсознании, можно получить устойчивый результат — навсегда, без откатов и необходимости постоянно бороться с собой.
                        </p>
                    </div>
                </div>

                {/* Statistics bars */}
                <div className="bg-white border border-neutral-200/80 rounded-3xl p-6 md:p-10 shadow-xs">
                    <h3 className="text-lg md:text-xl font-semibold text-neutral-900 text-center mb-1 bg-linear-to-r from-neutral-900 to-neutral-700 bg-clip-text text-transparent">
                        Результаты научных исследований успеха разных подходов:
                    </h3>
                    <p className="text-xs text-neutral-400 text-center italic mb-10">
                        Источник: Psychotherapy: Theory, Research and Practice, Alfred A. Barrios, Ph.D.
                    </p>

                    <div className="space-y-8">
                        {stats.map((item, idx) => (
                            <div key={idx} className={`flex flex-col gap-2 p-4 rounded-2xl transition-all ${item.featured ? 'bg-emerald-50/40 border border-emerald-100/50' : ''}`}>
                                <div className="flex justify-between items-baseline">
                                    <div>
                                        <span className={`text-sm md:text-base font-semibold ${item.featured ? 'text-emerald-900 font-serif' : 'text-neutral-700'}`}>
                                            {item.label}
                                        </span>
                                        <span className="text-xs text-neutral-400 block mt-0.5">{item.sessions}</span>
                                    </div>
                                    <span className={`text-xl md:text-2xl font-bold ${item.featured ? 'text-emerald-700' : 'text-neutral-900'}`}>
                                        {item.success}%
                                    </span>
                                </div>
                                <div className="h-3 w-full bg-neutral-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ease-out ${
                                            item.featured
                                                ? "bg-linear-to-r from-emerald-600 to-green-500"
                                                : "bg-neutral-400/80"
                                        }`}
                                        style={{ width: animated ? `${item.success}%` : "0%" }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <p className="text-neutral-800 text-sm md:text-base italic mb-6 font-medium">
                        Готовы попробовать подход, который работает на уровне причины, а не симптома?
                    </p>
                    <button className="bg-emerald-700 hover:bg-emerald-800 text-white rounded-full px-9 h-12 inline-flex items-center transition-all hover:scale-[1.02] shadow-md ring-offset-2 ring-1 ring-emerald-950 font-medium text-sm gap-1.5 open-modal-btn">
                        Записаться на диагностику
                        <ArrowRightIcon className="size-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
