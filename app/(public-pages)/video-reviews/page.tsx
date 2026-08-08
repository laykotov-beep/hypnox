"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";

export default function VideoReviewsPage() {
    const videoReviews = [
        {
            title: "Екатерина, 29 лет",
            pain: "Три года не спускалась в метро из-за внезапных панических атак. Пила антидепрессанты.",
            result: "Прошли 5 сессий. Полностью отменили препараты с врачом. Ездит на метро каждый день без тревоги.",
            duration: "Видео-отзыв: 4 мин"
        },
        {
            title: "Михаил, 35 лет",
            pain: "Паника накрывала за рулем на трассе и в пробках. Приходилось съезжать на обочину и пить воду.",
            result: "После 4 занятий восстановили контроль. Спокойно совершил поездку на 400 км без единого приступа.",
            duration: "Видео-отзыв: 3 мин"
        },
        {
            title: "Мария, 31 год",
            pain: "Боялась оставаться одна дома. Муж не мог уйти на работу, вызывали скорую три раза в неделю.",
            result: "Убрали первопричину страха. Остается одна, спит без света, скорую больше не вызывали.",
            duration: "Видео-отзыв: 5 мин"
        }
    ];

    return (
        <div className="bg-[#0f172a] text-white min-h-screen pt-32 pb-24">
            <div className="max-w-4xl mx-auto px-6">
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
                        Истории освобождения
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Видео-отзывы <span>клиентов</span>
                    </h1>
                    <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed">
                        Реальные отзывы людей, которые прошли индивидуальный протокол проработки панических атак. Послушайте, как они вернулись к нормальной жизни.
                    </p>
                </div>

                {/* Video Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {videoReviews.map((review, idx) => (
                        <div key={idx} className="outline-card flex flex-col justify-between border-[#334155] bg-[#1e293b] rounded-[4px] p-6 hover:border-[#ff6200]/40 transition-all duration-300">
                            <div>
                                {/* Video Placeholder Slot */}
                                <div className="relative aspect-video w-full bg-[#141414] border border-[#334155] rounded-[4px] flex items-center justify-center group cursor-pointer mb-6 overflow-hidden">
                                    <div className="absolute inset-0 bg-[#ff6200]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="size-14 rounded-full bg-[#0f172a] border border-[#ff6200]/30 text-[#ff6200] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        <Play className="size-6 fill-current translate-x-[2px]" />
                                    </div>
                                    <div className="absolute bottom-3 right-3 text-[10px] uppercase font-semibold text-[#94a3b8] bg-[#0f172a] px-2.5 py-1 border border-[#334155]">
                                        {review.duration}
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold mb-3">{review.title}</h3>
                                <div className="space-y-3 text-sm">
                                    <p className="text-[#94a3b8] italic">
                                        <span className="text-neutral-500 not-italic uppercase font-semibold text-[10px] tracking-wider block mb-1">Проблема (До):</span>
                                        «{review.pain}»
                                    </p>
                                    <p className="text-[#ffffff]">
                                        <span className="text-[#ff6200] uppercase font-semibold text-[10px] tracking-wider block mb-1">Результат (После):</span>
                                        {review.result}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Call to Action */}
                <div className="mt-16 outline-card border-[#ff6200]/30 text-center py-10 md:py-14 bg-[#1e293b] rounded-[4px]">
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
                        Хотите такой же <span>результат</span>?
                    </h2>
                    <p className="text-[#94a3b8] text-sm max-w-lg mx-auto mb-8 leading-relaxed">
                        Не откладывайте жизнь на потом. Запишитесь на диагностическую сессию в Zoom, и мы найдем корень вашей тревоги.
                    </p>
                    <button className="btn-orange open-modal-btn cursor-pointer">
                        Записаться на диагностику
                    </button>
                </div>
            </div>
        </div>
    );
}
