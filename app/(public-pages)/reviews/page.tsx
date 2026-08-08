"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, MessageSquare, ShieldCheck, ZoomIn, X } from "lucide-react";

export default function ReviewsPage() {
    const [selectedImg, setSelectedImg] = useState<{ src: string; caption: string } | null>(null);

    const screenshots = [
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-05-09.jpg",
            caption: "Отзыв о проработке тревожности и мышечных зажимов"
        },
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-05-26.jpg",
            caption: "Результат после первой проработки панических атак"
        },
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-05-34.jpg",
            caption: "Обратная связь от клиента по итогу курса терапии"
        },
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-05-44.jpg",
            caption: "Освобождение от страха поездок на метро и в транспорте"
        },
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-05-56.jpg",
            caption: "Отзыв о снятии постоянного напряжения и апатии"
        },
        {
            src: "/assets/images/reviews/photo_2025-09-27_21-06-42.jpg",
            caption: "Избавление от страха упасть в обморок на людях"
        }
    ];

    return (
        <div className="bg-[#0f172a] text-white min-h-screen pt-32 pb-24 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="orange-glow top-[5%] left-[-20%] opacity-40 absolute"></div>
            <div className="orange-glow bottom-[10%] right-[-20%] opacity-30 absolute"></div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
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
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest">
                            Отзывы клиентов
                        </span>
                        <span className="text-neutral-600">·</span>
                        <span className="inline-flex items-center gap-1 text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                            <Star className="size-3 fill-amber-400" />
                            Подтверждённые результаты
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Текстовые <span>отзывы и скриншоты</span>
                    </h1>
                    <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed">
                        Реальные отчеты и сообщения клиентов из мессенджеров после проработки панических атак, фобий и тревожности. Нажмите на картинку для увеличения.
                    </p>
                </div>

                {/* Sub-navigation to Video Reviews */}
                <div className="mb-12 p-6 border border-[#334155] bg-[#1e293b]/80 rounded-[4px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center text-[#ff6200]">
                            <MessageSquare className="size-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-sm">Ищете видео-разборы сессий?</h3>
                            <p className="text-xs text-[#94a3b8]">Смотрите живые видео-откровения клиентов на отдельной странице.</p>
                        </div>
                    </div>
                    <Link href="/video-reviews" className="btn-outline text-xs whitespace-nowrap">
                        Смотреть видео-отзывы →
                    </Link>
                </div>

                {/* Screenshots Grid — Full preview without cropping */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {screenshots.map((item, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => setSelectedImg(item)}
                            className="border border-[#334155] bg-[#1e293b] rounded-[6px] overflow-hidden hover:border-[#ff6200] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                        >
                            <div className="relative aspect-[3/4] w-full bg-[#0a0f1d] p-3 flex items-center justify-center overflow-hidden">
                                <Image
                                    src={item.src}
                                    alt={item.caption}
                                    fill
                                    className="object-contain group-hover:scale-102 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-[#0f172a]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs">
                                    <ZoomIn className="size-5 text-[#ff6200]" />
                                    <span>Увеличить скриншот</span>
                                </div>
                            </div>
                            <div className="p-4 border-t border-[#334155] bg-[#1e293b]">
                                <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                                    {item.caption}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Guarantee Note */}
                <div className="mt-16 border border-emerald-500/20 bg-emerald-500/5 rounded-[4px] p-8 text-center max-w-2xl mx-auto">
                    <div className="inline-flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-2">
                        <ShieldCheck className="size-5" />
                        Анонимность и согласие клиентов
                    </div>
                    <p className="text-xs text-[#94a3b8] leading-relaxed mb-6">
                        Все скриншоты переписок и отзывы публикуются исключительно с разрешения клиентов. Личные данные анонимизированы для защиты частной жизни.
                    </p>
                    <button className="btn-orange open-modal-btn cursor-pointer">
                        Записаться на бесплатную диагностику
                    </button>
                </div>
            </div>

            {/* Lightbox / Modal for viewing full screenshot */}
            {selectedImg && (
                <div 
                    onClick={() => setSelectedImg(null)}
                    className="fixed inset-0 z-[300] bg-[#000000]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                >
                    <div 
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-w-4xl max-h-[90vh] w-full bg-[#1e293b] border border-[#334155] rounded-[6px] p-4 flex flex-col items-center overflow-hidden"
                    >
                        <button 
                            onClick={() => setSelectedImg(null)}
                            className="absolute top-4 right-4 z-10 bg-[#0f172a] text-white hover:text-[#ff6200] p-2 rounded-full border border-[#334155] cursor-pointer transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                        <div className="relative w-full h-[70vh] my-2">
                            <Image
                                src={selectedImg.src}
                                alt={selectedImg.caption}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="text-center pt-2 text-xs text-[#94a3b8]">
                            {selectedImg.caption}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
