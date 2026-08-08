"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, ArrowRight } from "lucide-react";

export default function QuizSection() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [completed, setCompleted] = useState(false);

    const questions = [
        {
            title: "Что происходит, когда вы оказываетесь в метро, пробке или людном месте?",
            options: [
                "Тело сжимается, сердце начинает бешено колотиться, ищу глазами ближайший выход.",
                "Включаю жесткий самоконтроль, пытаюсь дышать по схемам и не показать виду.",
                "Я просто избегаю таких мест или езжу только с сопровождением близких."
            ]
        },
        {
            title: "Как ваше тело реагирует на резкий всплеск пульса или нехватку воздуха?",
            options: [
                "Мгновенный ужас 'я сейчас умру или сойду с ума', судорожно замеряю пульс.",
                "Пытаюсь логически объяснить себе, что всё в порядке, но телесная сирена нарастает.",
                "Пью успокоительные или ищу место, где можно прилечь и переждать."
            ]
        },
        {
            title: "Удается ли вам спокойно отдохнуть или лечь спать без проверки состояния?",
            options: [
                "Нет, в тишине начнется прислушивание к телу — одна мысль запускает тревожную волну.",
                "Отдых превращается во 'вторую работу', голова постоянно загружена контролем.",
                "Засыпаю с трудом, часто просыпаюсь ночью от резкого выброса адреналина."
            ]
        },
        {
            title: "Сколько способов вы уже попробовали для исправления ситуации?",
            options: [
                "Книги и курсы — знаю теории наизусть, но тело продолжает включать команду 'ПАНИКА'.",
                "Разговорных психологов — выговариваюсь, но реальный рефлекс страха остается на месте.",
                "Врачи, скорые и таблетки — глушат сигналы тела, но не меняют привычные действия."
            ]
        }
    ];

    const handleSelectOption = (optionIndex: number) => {
        const nextAnswers = [...answers, optionIndex];
        setAnswers(nextAnswers);

        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setCompleted(true);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setAnswers([]);
        setCompleted(false);
    };

    return (
        <section className="section-padding bg-[#1e293b]/60 backdrop-blur-[2px] relative border-t border-b border-[#334155]" id="quiz">
            <div className="max-w-3xl mx-auto text-center mb-10">
                <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                    Экспресс-диагностика
                </span>
                <h2 className="section-title">
                    На каком этапе <span>застрял ваш контроль</span>?
                </h2>
                <p className="section-subtitle">
                    Ответьте на 4 коротких вопроса, чтобы определить ваш ведущий паттерн телесной тревоги.
                </p>
            </div>

            <div className="max-w-2xl mx-auto outline-card bg-[#0f172a]/90 rounded-[4px] p-6 md:p-10 border border-[#334155] relative overflow-hidden">
                {!completed ? (
                    <div>
                        {/* Progress Header */}
                        <div className="flex items-center justify-between text-xs text-[#94a3b8] mb-6 pb-4 border-b border-[#334155]">
                            <span>Вопрос {currentStep + 1} из {questions.length}</span>
                            <div className="flex gap-1.5">
                                {questions.map((_, i) => (
                                    <div 
                                        key={i} 
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            i <= currentStep ? "w-6 bg-[#ff6200]" : "w-2 bg-[#334155]"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Question Title */}
                        <h3 className="text-lg md:text-xl font-bold mb-6 text-white leading-snug">
                            {questions[currentStep].title}
                        </h3>

                        {/* Options */}
                        <div className="space-y-3">
                            {questions[currentStep].options.map((optionText, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSelectOption(idx)}
                                    className="w-full text-left p-4 rounded-[4px] bg-[#1e293b] border border-[#334155] hover:border-[#ff6200] hover:bg-[#ff6200]/5 text-sm text-neutral-200 transition-all duration-200 flex items-center justify-between group cursor-pointer"
                                >
                                    <span>{optionText}</span>
                                    <ArrowRight className="size-4 text-neutral-600 group-hover:text-[#ff6200] group-hover:translate-x-1 transition-all flex-shrink-0 ml-3" />
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Results View */
                    <div className="text-center py-4">
                        <div className="size-14 rounded-full bg-[#ff6200]/10 border border-[#ff6200]/30 flex items-center justify-center text-[#ff6200] mx-auto mb-4">
                            <CheckCircle2 className="size-8" />
                        </div>
                        <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-2">
                            Результат экспресс-теста
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">
                            У вас зафиксирован паттерн «Гиперконтроль телесной опасности»
                        </h3>
                        <p className="text-sm text-[#94a3b8] leading-relaxed mb-6 max-w-lg mx-auto">
                            Ваша нервная система выучила старую инструкцию защиты. Ваш логический ум понимает все причины, но в теле раз за разом срабатывает автоматическая сирена. На бесплатной диагностике мы разберем эту цепочку до молекул.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="btn-orange open-modal-btn w-full sm:w-auto cursor-pointer">
                                Записаться на бесплатную диагностику
                            </button>
                            <button 
                                onClick={handleReset}
                                className="btn-outline w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer text-xs"
                            >
                                <RotateCcw className="size-3.5" />
                                Пройти заново
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
