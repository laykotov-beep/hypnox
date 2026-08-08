"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

export default function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("cookie_accepted");
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const acceptCookie = () => {
        localStorage.setItem("cookie_accepted", "true");
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-md z-[200] bg-[#1e293b]/95 backdrop-blur-md border border-[#334155] p-5 rounded-[6px] shadow-2xl text-white text-xs leading-relaxed animate-fade-in">
            <div className="flex items-start gap-3.5">
                <Cookie className="size-6 text-[#ff6200] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                    <p className="text-neutral-200">
                        Наш сайт использует файлы cookie и веб-аналитику (Яндекс.Метрику, Top.Mail.Ru) для комфортной работы сервиса и анализа посещаемости. Подробнее — в{" "}
                        <Link href="/privacy" className="text-[#ff6200] hover:underline font-medium">
                            Политике конфиденциальности
                        </Link>.
                    </p>
                    <div className="mt-4 flex items-center justify-end gap-3">
                        <button
                            onClick={acceptCookie}
                            className="bg-[#ff6200] hover:bg-[#e05300] text-white font-semibold px-5 py-2 rounded-[4px] transition-colors cursor-pointer"
                        >
                            Принять
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
