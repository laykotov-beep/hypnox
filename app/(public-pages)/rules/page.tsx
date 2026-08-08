"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, CheckCircle2, AlertTriangle, Clock, HeadphoneOff } from "lucide-react";

export default function RulesPage() {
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
                        Регламент и этика
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Правила и условия <span>работы</span>
                    </h1>
                    <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed">
                        Для достижения глубинного и устойчивого результата в терапии необходимы сфокусированность, ответственность двух сторон и соблюдение базовой безопасности.
                    </p>
                </div>

                <div className="space-y-8">
                    {/* 1. Противопоказания */}
                    <div className="outline-card border-red-500/20 bg-red-500/5 rounded-[4px] p-8">
                        <div className="flex items-center gap-3 text-red-400 font-bold text-lg mb-4">
                            <ShieldAlert className="size-6 flex-shrink-0" />
                            Противопоказания к гипнотерапии
                        </div>
                        <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                            Я работаю с паническими атаками, фобиями и тревогой психогенного характера. Однако гипнотерапия строго противопоказана в следующих случаях:
                        </p>
                        <ul className="space-y-2 text-sm text-[#94a3b8]">
                            <li className="flex items-start gap-2">
                                <span className="text-red-400 font-bold">•</span>
                                <span>Шизофрения, биполярное аффективное расстройство (БАР), психозы, эпилепсия.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-400 font-bold">•</span>
                                <span>Приём тяжелых нейролептиков и транквилизаторов в острой фазе (обсуждается индивидуально).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-400 font-bold">•</span>
                                <span>Возраст младше 18 лет (работа только с совершеннолетними).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-400 font-bold">•</span>
                                <span>Алкогольное или наркотическое опьянение в день сессии.</span>
                            </li>
                        </ul>
                    </div>

                    {/* 2. Требования к сессии */}
                    <div className="outline-card border-[#334155] bg-[#1e293b] rounded-[4px] p-8">
                        <div className="flex items-center gap-3 text-[#ff6200] font-bold text-lg mb-4">
                            <HeadphoneOff className="size-6 flex-shrink-0" />
                            Подготовка к онлайн-сессии
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border border-[#334155] bg-[#0f172a] p-5 rounded">
                                <h3 className="font-semibold text-sm mb-2 text-white">Изолированное помещение</h3>
                                <p className="text-xs text-[#94a3b8] leading-relaxed">
                                    Вы должны находиться в тихой комнате один. Никто из родных, детей или домашних животных не должен входить или отвлекать вас во время работы.
                                </p>
                            </div>
                            <div className="border border-[#334155] bg-[#0f172a] p-5 rounded">
                                <h3 className="font-semibold text-sm mb-2 text-white">Наушники и хорошая связь</h3>
                                <p className="text-xs text-[#94a3b8] leading-relaxed">
                                    Обязательно используйте проводные или качественные беспроводные наушники с микрофоном для четкого погружения и слышимости голоса.
                                </p>
                            </div>
                            <div className="border border-[#334155] bg-[#0f172a] p-5 rounded">
                                <h3 className="font-semibold text-sm mb-2 text-white">Фиксация телефона / камеры</h3>
                                <p className="text-xs text-[#94a3b8] leading-relaxed">
                                    Камера должна быть зафиксирована на подставке так, чтобы отчётливо было видно ваше лицо и плечи. Держать телефон в руке запрещено.
                                </p>
                            </div>
                            <div className="border border-[#334155] bg-[#0f172a] p-5 rounded">
                                <h3 className="font-semibold text-sm mb-2 text-white">Удобное положение</h3>
                                <p className="text-xs text-[#94a3b8] leading-relaxed">
                                    Стул с поддержкой спины или кресло/диван, где вы сможете комфортно откинуться и расслабить тело.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 3. Оплата и переносы */}
                    <div className="outline-card border-[#334155] bg-[#1e293b] rounded-[4px] p-8">
                        <div className="flex items-center gap-3 text-amber-400 font-bold text-lg mb-4">
                            <Clock className="size-6 flex-shrink-0" />
                            Регламент переносов и опозданий
                        </div>
                        <ul className="space-y-3 text-sm text-[#94a3b8]">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 className="size-4 text-[#ff6200] flex-shrink-0 mt-0.5" />
                                <span><strong>Бесплатный перенос:</strong> Допускается не позднее чем за 24 часа до согласованного времени сессии.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <AlertTriangle className="size-4 text-amber-400 flex-shrink-0 mt-0.5" />
                                <span><strong>Отмена менее чем за 24 часа:</strong> В случае более поздней отмены или неявки сессия считается проведенной и сгорает (100% оплата), так как это время забронировано за вами.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 className="size-4 text-[#ff6200] flex-shrink-0 mt-0.5" />
                                <span><strong>Опоздания:</strong> Время опоздания вычитается из длительности вашей сессии. Пожалуйста, подключайтесь ровно в назначенное время.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 text-center border-t border-[#334155] pt-12">
                    <p className="text-sm text-[#94a3b8] mb-6">
                        Ознакомились с правилами и готовы к глубокой работе над причиной панических атак?
                    </p>
                    <button className="btn-orange open-modal-btn cursor-pointer">
                        Записаться на бесплатную диагностику
                    </button>
                </div>
            </div>
        </div>
    );
}
