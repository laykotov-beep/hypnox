"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { XIcon } from "lucide-react";

export default function ModalForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [symptoms, setSymptoms] = useState("");
    const [tried, setTried] = useState("");
    const [ready, setReady] = useState("");

    useEffect(() => {
        const handleGlobalClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest(".open-modal-btn")) {
                e.preventDefault();
                setIsOpen(true);
                document.body.style.overflow = "hidden";
            }
        };

        window.addEventListener("click", handleGlobalClick);
        return () => window.removeEventListener("click", handleGlobalClick);
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        document.body.style.overflow = "auto";
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const textMessage = 
`🎯 АНКЕТА НА РАЗБОР ПАНИКИ:
👤 Имя: ${name.trim()}
🧬 Симптомы и триггеры: ${symptoms.trim()}
💊 Что пробовал(а): ${tried.trim()}
⚡ Готовность работать с подсознанием: ${ready}/10`;

        const telegramUsername = "Timotheos_D";
        const url = `https://t.me/${telegramUsername}?text=${encodeURIComponent(textMessage)}`;

        window.open(url, "_blank");

        setName("");
        setSymptoms("");
        setTried("");
        setReady("");
        handleClose();
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={handleClose}
        >
            <div 
                className="bg-[#fbfef9] border border-slate-200/80 w-full max-w-lg rounded-3xl p-6 md:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button 
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
                >
                    <XIcon className="size-5" />
                </button>

                <h2 className="text-xl md:text-2xl font-semibold text-slate-900 pr-6">
                    Анкета на бесплатный разбор паники
                </h2>
                <p className="text-xs text-slate-500 mt-2 mb-6 leading-relaxed">
                    Ответь честно. Я беру на разбор только тех, кто реально устал терпеть свои приступы и готов с этим работать.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="modal-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                            Как тебя зовут?
                        </label>
                        <input 
                            type="text" 
                            id="modal-name" 
                            required 
                            placeholder="Иван"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all"
                        />
                    </div>

                    <div>
                        <label htmlFor="modal-symptoms" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                            В каких ситуациях тебя накрывает паника и как это ощущается в теле?
                        </label>
                        <textarea 
                            id="modal-symptoms" 
                            rows={3} 
                            required 
                            placeholder="Например: трясет в метро, не хватает воздуха, боюсь упасть..."
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all resize-none"
                        />
                    </div>

                    <div>
                        <label htmlFor="modal-tried" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                            Что ты уже пробовал(а), чтобы избавиться от этого, и помогло ли?
                        </label>
                        <textarea 
                            id="modal-tried" 
                            rows={2} 
                            required 
                            placeholder="Например: пил таблетки, ходил к психологу, не помогло..."
                            value={tried}
                            onChange={(e) => setTried(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all resize-none"
                        />
                    </div>

                    <div>
                        <label htmlFor="modal-ready" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                            Насколько ты готов(а) работать с подсознанием, чтобы убрать панику?
                        </label>
                        <select 
                            id="modal-ready" 
                            required
                            value={ready}
                            onChange={(e) => setReady(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all"
                        >
                            <option value="" disabled>Выбери готовность</option>
                            <option value="10">10 / Готов работать прямо сейчас, задолбался терпеть</option>
                            <option value="8">8 / Очень хочу решить, ищу выход</option>
                            <option value="5">5 / Хочу просто послушать советы</option>
                            <option value="3">3 / Сомневаюсь, что мне что-то поможет</option>
                        </select>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl h-11 flex items-center justify-center transition-colors font-medium text-sm mt-6 shadow-xs hover:scale-[1.01] transition-transform cursor-pointer"
                    >
                        Отправить анкету в Telegram Данилу
                    </button>

                    <p className="text-[10px] text-slate-400 text-center leading-normal pt-2">
                        Нажимая кнопку, вы принимаете условия{" "}
                        <Link href="/privacy" target="_blank" className="underline hover:text-emerald-700">
                            Политики конфиденциальности
                        </Link>{" "}
                        и даете{" "}
                        <Link href="/personal-data" target="_blank" className="underline hover:text-emerald-700">
                            Согласие на обработку персональных данных
                        </Link>.
                    </p>
                </form>
            </div>
        </div>
    );
}
