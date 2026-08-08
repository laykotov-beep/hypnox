"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Youtube, Instagram, Send, Globe, ShieldCheck } from "lucide-react";
import QuizSection from "@/components/quiz-section";

export default function Home() {
    const [faqOpen, setFaqOpen] = useState<number | null>(0);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const toggleFaq = (idx: number) => {
        setFaqOpen(faqOpen === idx ? null : idx);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim()) {
            alert("Пожалуйста, заполните имя и контактные данные.");
            return;
        }
        setIsSuccess(true);

        const message = `Привет, Данил! Меня зовут ${name}. Хочу записаться к тебе на бесплатную диагностику. Мой телефон/Telegram: ${phone}.`;
        const encodedText = encodeURIComponent(message);
        window.open(`https://t.me/Timotheos_D?text=${encodedText}`, "_blank");
    };

    return (
        <div className="text-white min-h-screen relative overflow-hidden">
            {/* Ambient glows (Orange background circles) */}
            <div className="orange-glow top-[5%] left-[-20%] opacity-60 absolute"></div>
            <div className="orange-glow top-[35%] right-[-20%] opacity-50 absolute"></div>
            <div className="orange-glow bottom-[15%] left-[10%] opacity-40 absolute"></div>

            {/* ① HERO — фото во всю правую половину, текст слева */}
            <section
                className="relative overflow-hidden min-h-[95vh] flex items-center"
                id="home"
            >
                {/* Текстовый блок — левые 55% */}
                <div className="section-padding pt-32 md:pt-40 w-full lg:w-[55%] relative">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Данил Тимощенко · Практическая гипнотерапия
                    </span>
                    <h1 className="section-title">
                        Избавьтесь от <span>панических атак, страхов и тревоги</span> 
                    </h1>
                    <p className="section-subtitle">
                        Глубинная работа с подсознанием онлайн из любой точки мира. Даже если другие методы и попытки саморегуляции не дали ожидаемого отклика — мы найдем и уберем причину, из-за которой ваше тело снова и снова включает сирену тревоги.
                    </p>
                    <div className="flex flex-wrap gap-4 items-center">
                        <button className="btn-orange open-modal-btn cursor-pointer">
                            Записаться на диагностику
                        </button>
                        <a href="#formats" className="btn-outline">
                            Форматы работы
                        </a>
                    </div>
                </div>

                {/* Фото — абсолютно, правая половина, полная высота секции */}
                <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[48%] select-none pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-l from-[#ff6200]/10 via-transparent to-transparent z-0" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[70%] bg-[#ff6200]/8 blur-[80px] rounded-full z-0" />

                    <Image
                        src="/assets/images/danil-hero-final.png"
                        alt="Данил Тимощенко"
                        fill
                        priority
                        className="object-contain object-bottom"
                    />
                </div>
            </section>

            {/* ② СМЫСЛОВОЙ ЭКРАН 2: Встреча и Снятие вины */}
            <section className="section-padding bg-[#1e293b]/60 backdrop-blur-[2px] relative border-t border-b border-[#334155]">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Главное осознание
                    </span>
                    <h2 className="text-2xl md:text-4xl font-extrabold mb-6 leading-tight">
                        «Я всё понимаю умом, но тело продолжает <span className="text-[#ff6200]">тревожиться»</span>
                    </h2>
                    <p className="text-[#94a3b8] text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-8">
                        Почему годы самоанализа, умных книг и попыток «успокоиться» сохраняют внутренний спазм? Ваша нервная система просто удерживает старую защиту. 
                    </p>
                    <div className="p-6 md:p-8 border border-[#ff6200]/30 bg-[#ff6200]/5 rounded-[4px] text-left max-w-2xl mx-auto">
                        <div className="flex items-start gap-4">
                            <ShieldCheck className="size-8 text-[#ff6200] flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-white text-base mb-2">Ваша психика и тело полностью исправны</h3>
                                <p className="text-xs md:text-sm text-[#94a3b8] leading-relaxed">
                                    Ваша психика и тело работают правильно, защищая вас от старой эмоциональной боли. Произошел сбой в подсознательной программе выживания. Мы найдем точку разлада и отпишем эту реакцию.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ③ ЗАПРОСЫ (Симптомы паники) */}
            <section className="section-padding relative" id="recog">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Узнаёте себя?
                    </span>
                    <h2 className="section-title">
                        Как выглядит <span>жизнь с паническими атаками</span>:
                    </h2>
                    <p className="section-subtitle">
                        Паника страшна не только самим приступом. Гораздо страшнее потом жить в постоянном ожидании, где она накроет в следующий раз.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">01</div>
                        <h3 className="card-title">Ночные приступы</h3>
                        <p className="card-desc">
                            «Вы лежите ночью, прислушиваетесь к сердцу, и одна мысль уже запускает ужас: сейчас опять начнется». Страшно закрывать глаза, сон становится пыткой.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">02</div>
                        <h3 className="card-title">Жизнь в ожидании</h3>
                        <p className="card-desc">
                            Постоянный страх следующего приступа. Вы боитесь оставаться одни дома, боитесь находиться на людях и всегда просчитываете план побега.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">03</div>
                        <h3 className="card-title">Постоянный самоконтроль</h3>
                        <p className="card-desc">
                            Вы постоянно проверяете пульс 24/7. Сердце резко колотится, не хватает воздуха, бросает в жар или холод, а в голове мысль: «я сейчас умру» или «сойду с ума».
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">04</div>
                        <h3 className="card-title">Сужение маршрутов</h3>
                        <p className="card-desc">
                            Избегание метро, торговых центров, пробок, полетов или поездок. Каждый месяц ваш список доступных мест и свобода перемещения становятся всё меньше.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">05</div>
                        <h3 className="card-title">Бесполезные обследования</h3>
                        <p className="card-desc">
                            Когда ваше тело кричит «опасность», а врачи и скорая разводят руками и говорят, что с сердцем всё в порядке. Вам нужен не совет «успокойтесь», а понятная карта выхода.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="card-num">06</div>
                        <h3 className="card-title">Потеря контроля</h3>
                        <p className="card-desc">
                            Панические атаки забирают не только спокойствие. Они забирают свободу, работу, близость и ощущение, что на собственное тело вообще можно положиться.
                        </p>
                    </div>
                </div>
            </section>

            {/* ④ ПОЧЕМУ ПРОШЛЫЕ МЕТОДЫ НЕ ПОМОГЛИ */}
            <section className="section-padding bg-[#1e293b]/40 backdrop-blur-[2px] relative border-t border-b border-[#334155]">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Разбор опыта
                    </span>
                    <h2 className="section-title">
                        Почему предыдущие попытки <span>не дали результата</span>:
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    <div className="outline-card bg-[#0f172a]/80 p-6 rounded-[4px] border border-[#334155]">
                        <span className="text-[#ff6200] text-xs font-semibold uppercase tracking-wider block mb-2">Путь 1</span>
                        <h3 className="text-base font-bold mb-2">Разговорная терапия</h3>
                        <p className="text-xs text-[#94a3b8] leading-relaxed">
                            Выговор выравнивает эмоциональный фон ума на вечер, но тело продолжает сжиматься при следующем триггере.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/80 p-6 rounded-[4px] border border-[#334155]">
                        <span className="text-[#ff6200] text-xs font-semibold uppercase tracking-wider block mb-2">Путь 2</span>
                        <h3 className="text-base font-bold mb-2">Антидепрессанты и препараты</h3>
                        <p className="text-xs text-[#94a3b8] leading-relaxed">
                            Глушат сигналы тела, но не меняют привычные действия и логику нервной системы.
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/80 p-6 rounded-[4px] border border-[#334155]">
                        <span className="text-[#ff6200] text-xs font-semibold uppercase tracking-wider block mb-2">Путь 3</span>
                        <h3 className="text-base font-bold mb-2">Умные книги и коучинг</h3>
                        <p className="text-xs text-[#94a3b8] leading-relaxed">
                            Дают знания в голове, но это не убирает автоматическую команду организма "ПАНИКА".
                        </p>
                    </div>
                    <div className="outline-card bg-[#0f172a]/80 p-6 rounded-[4px] border border-[#334155]">
                        <span className="text-[#ff6200] text-xs font-semibold uppercase tracking-wider block mb-2">Путь 4</span>
                        <h3 className="text-base font-bold mb-2">Медитации и дыхание</h3>
                        <p className="text-xs text-[#94a3b8] leading-relaxed">
                            Превращаются во "вторую работу", которую вам опять нужно выполнить идеально.
                        </p>
                    </div>
                </div>
            </section>

            {/* ⑤ РЕЗУЛЬТАТЫ */}
            <section className="section-padding relative" id="results">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Результат
                    </span>
                    <h2 className="section-title">
                        Что изменится <span>после нашей работы</span>:
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                        <h3 className="card-title text-[#ff6200]">Перестанете бояться тела</h3>
                        <p className="card-desc mt-2">
                            Вы разберетесь в процессах своего тела и снимите страх перед его симптомами. Сердцебиение и дыхание больше не будут командовать каждым вашим шагом.
                        </p>
                    </div>
                    <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                        <h3 className="card-title text-[#ff6200]">Сбережете годы жизни</h3>
                        <p className="card-desc mt-2">
                            Вместо того чтобы годами обсуждать прошлое, большинство клиентов получают ощутимый результат за 3–6 сессий. Будете посвящать время жизни, бизнесу и семье.
                        </p>
                    </div>
                    <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                        <h3 className="card-title text-[#ff6200]">Вернете свободу перемещения</h3>
                        <p className="card-desc mt-2">
                            Сможете спокойно ездить в метро, летать на самолетах, оставаться дома наедине с собой и ездить на машине без страха «а вдруг накроет».
                        </p>
                    </div>
                </div>
            </section>

            {/* ⑥ ПОШАГОВЫЙ ПУТЬ КЛИЕНТА */}
            <section className="section-padding bg-[#1e293b]/40 backdrop-blur-[2px] relative border-t border-b border-[#334155]" id="timeline">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Как это устроено
                    </span>
                    <h2 className="section-title">
                        Карта вашего выхода: <span>4 шага к свободе</span>
                    </h2>
                    <p className="section-subtitle">
                        Простой пошаговый процесс освобождения от паники без неизвестности:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-semibold text-[#ff6200] uppercase mb-4">Шаг 1</div>
                            <h3 className="text-lg font-bold mb-2">Разбор симптомов</h3>
                            <p className="text-sm text-[#94a3b8]">
                                Разбираем, что именно происходит с вами в момент приступа: какие ощущения в теле пугают сильнее всего.
                            </p>
                        </div>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-semibold text-[#ff6200] uppercase mb-4">Шаг 2</div>
                            <h3 className="text-lg font-bold mb-2">Поиск причины</h3>
                            <p className="text-sm text-[#94a3b8]">
                                Находим внутреннее событие или период, в котором ваше тело научилось растить тревогу.
                            </p>
                        </div>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-semibold text-[#ff6200] uppercase mb-4">Шаг 3</div>
                            <h3 className="text-lg font-bold mb-2">Переобучение мозга</h3>
                            <p className="text-sm text-[#94a3b8]">
                                Работаем напрямую с первопричиной тревоги. Переобучаем автоматическую реакцию вашего мозга.
                            </p>
                        </div>
                    </div>
                    <div className="outline-card bg-[#0f172a]/60 backdrop-blur-[1px] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-semibold text-[#ff6200] uppercase mb-4">Шаг 4</div>
                            <h3 className="text-lg font-bold mb-2">Свобода без контроля</h3>
                            <p className="text-sm text-[#94a3b8]">
                                Возвращаем спокойствие в обычные ситуации. Вы снова спите, ездите и остаетесь одни.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ⑦ СТАТИСТИКА BARRIOS И ФАКТЫ О ПРАКТИКЕ */}
            <section className="section-padding relative" id="stats">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                            Эффективность
                        </span>
                        <h2 className="section-title">
                            Гипнотерапия решает проблему <span>быстрее</span>
                        </h2>
                        <p className="section-subtitle">
                            Паника запускается в подсознании раньше, чем вы успеваете подумать. Это автоматический рефлекс тела. Лекарства лишь временно глушат симптомы, разговоры дают понять себя, а гипноз переобучает реакцию тела.
                        </p>
                        <div className="text-[11px] text-neutral-400 italic mt-6 leading-relaxed">
                            * Данные исследований Barrios A.A., Psychotherapy: Theory, Research and Practice, 1970. Приводятся в ознакомительных целях. Результаты индивидуальны и зависят от личной вовлеченности клиента.
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                            <div className="flex justify-between items-center text-sm font-semibold">
                                <span>Психоанализ</span>
                                <span className="text-[#ff6200]">38% результат / после 600 сессий</span>
                            </div>
                            <div className="stats-bar-container">
                                <div className="stats-bar-fill" style={{ width: "38%" }}></div>
                            </div>
                        </div>
                        <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                            <div className="flex justify-between items-center text-sm font-semibold">
                                <span>Поведенческая терапия (КПТ)</span>
                                <span className="text-[#ff6200]">72% результат / после 22 сессий</span>
                            </div>
                            <div className="stats-bar-container">
                                <div className="stats-bar-fill" style={{ width: "72%" }}></div>
                            </div>
                        </div>
                        <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                            <div className="flex justify-between items-center text-sm font-semibold">
                                <span>Гипнотерапия</span>
                                <span className="text-[#ff6200] font-bold">93% результат / после 6 сессий</span>
                            </div>
                            <div className="stats-bar-container">
                                <div className="stats-bar-fill" style={{ width: "93%" }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Понятные факт-карточки эксперта сразу под Barrios */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mt-12 pt-12 border-t border-[#334155]">
                    <div className="outline-card py-8 bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="text-3xl md:text-4xl font-extrabold text-[#ff6200] mb-2">2+ года</div>
                        <div className="text-xs uppercase tracking-wider text-neutral-400">Специализированной практики</div>
                    </div>
                    <div className="outline-card py-8 bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="text-3xl md:text-4xl font-extrabold text-[#ff6200] mb-2">1,000+ часов</div>
                        <div className="text-xs uppercase tracking-wider text-neutral-400">Индивидуальной работы</div>
                    </div>
                    <div className="outline-card py-8 bg-[#0f172a]/60 backdrop-blur-[1px]">
                        <div className="text-3xl md:text-4xl font-extrabold text-[#ff6200] mb-2">100% онлайн</div>
                        <div className="text-xs uppercase tracking-wider text-neutral-400">Zoom-сессии из любой точки мира</div>
                    </div>
                </div>
            </section>

            {/* ⑧ ИНТЕРАКТИВНЫЙ КВИЗ */}
            <QuizSection />

            {/* ⑨ ОТЗЫВЫ КЛИЕНТОВ */}
            <section className="section-padding relative" id="reviews">
                <div className="max-w-3xl mb-12">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Результаты работы
                    </span>
                    <h2 className="section-title">
                        Отзывы людей, <span>победивших панику</span>:
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="outline-card bg-[#1e293b]/50 border-neutral-800 rounded-[4px] p-6 flex flex-col justify-between">
                        <div>
                            <div className="text-xs text-neutral-500 mb-4">Алина, 34 года</div>
                            <p className="text-sm italic text-[#94a3b8] leading-relaxed mb-6">
                                «Вызывала скорую три раза в неделю. Пульс улетал под 140, думала, что сердце не выдержит. Вчера спокойно проехала 6 станций в метро!»
                            </p>
                        </div>
                        <span className="text-xs text-[#ff6200] font-semibold uppercase tracking-wider">Кейс: Метро и Скорая</span>
                    </div>

                    <div className="outline-card bg-[#1e293b]/50 border-neutral-800 rounded-[4px] p-6 flex flex-col justify-between">
                        <div>
                            <div className="text-xs text-neutral-500 mb-4">Елена, 29 лет</div>
                            <p className="text-sm italic text-[#94a3b8] leading-relaxed mb-6">
                                «Сидела на антидепрессантах 3 года. Проработали корень тревоги с Данилом. Уже полгода без паники и препаратов.»
                            </p>
                        </div>
                        <span className="text-xs text-[#ff6200] font-semibold uppercase tracking-wider">Кейс: Отмена препаратов</span>
                    </div>

                    <div className="outline-card bg-[#1e293b]/50 border-neutral-800 rounded-[4px] p-6 flex flex-col justify-between">
                        <div>
                            <div className="text-xs text-neutral-500 mb-4">Сергей, 42 года</div>
                            <p className="text-sm italic text-[#94a3b8] leading-relaxed mb-6">
                                «Панические атаки начались за рулем в пробках. За 5 сессий убрали первопричину — страх потери контроля.»
                            </p>
                        </div>
                        <span className="text-xs text-[#ff6200] font-semibold uppercase tracking-wider">Кейс: Паника за рулем</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                    <Link href="/reviews" className="btn-outline text-xs">
                        Смотреть скриншоты отзывов
                    </Link>
                    <Link href="/video-reviews" className="btn-orange text-xs">
                        Смотреть видео-отзывы →
                    </Link>
                </div>
            </section>

            {/* ⑩ ФОРМАТЫ И ЦЕНЫ */}
            <section className="section-padding bg-[#1e293b]/40 backdrop-blur-[2px] relative border-t border-b border-[#334155]" id="formats">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Стоимость
                    </span>
                    <h2 className="section-title">
                        Форматы участия и <span>стоимость</span>:
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
                    <div className="outline-card flex flex-col justify-between bg-[#0f172a]/80 backdrop-blur-[1px] border-neutral-800">
                        <div>
                            <span className="text-xs uppercase font-semibold text-[#ff6200] tracking-widest">Первый шаг</span>
                            <h3 className="text-xl font-bold mt-2">Диагностическая сессия</h3>
                            <p className="text-xs text-neutral-400 mt-1">Обязательный этап перед началом работы</p>
                            <ul className="space-y-2 mt-6 text-sm text-[#94a3b8]">
                                <li>• Стоимость: Бесплатно</li>
                                <li>• Длительность: 45 минут</li>
                                <li>• Формат: Видео-звонок в Zoom</li>
                                <li>• Подробный разбор вашей ситуации</li>
                                <li>• Поиск эмоциональных причин паники</li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-6 border-t border-[#334155]">
                            <div className="text-2xl font-bold mb-4 text-[#ff6200]">0 ₽ <span className="text-xs text-neutral-400 font-normal">/ Бесплатно</span></div>
                            <button className="btn-orange w-full open-modal-btn cursor-pointer">
                                Записаться
                            </button>
                        </div>
                    </div>

                    <div className="outline-card flex flex-col justify-between border-[#ff6200]/40 relative bg-[#0f172a]/80 backdrop-blur-[1px]">
                        <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#ff6200] text-[#0f172a] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-[2px]">
                            Рекомендуется
                        </div>
                        <div>
                            <span className="text-xs uppercase font-semibold text-[#ff6200] tracking-widest">Курсовая программа</span>
                            <h3 className="text-xl font-bold mt-2">Комплексное Освобождение</h3>
                            <p className="text-xs text-neutral-400 mt-1">Для полной проработки паники и тревожности</p>
                            <ul className="space-y-2 mt-6 text-sm text-[#94a3b8]">
                                <li>• 5 сессий по 1.5 часа (раз в неделю)</li>
                                <li>• Поиск и устранение всех триггеров</li>
                                <li>• Переобучение реакции тела на страх</li>
                                <li>• Поддержка в Telegram между сессиями</li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-6 border-t border-[#334155]">
                            <div className="text-2xl font-bold mb-4">Курс из 5 сессий</div>
                            <button className="btn-orange w-full open-modal-btn cursor-pointer">
                                Записаться
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ⑪ ПРАВИЛА И ОГРАНИЧЕНИЯ */}
            <section className="section-padding relative" id="rules">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Обязательно к прочтению
                    </span>
                    <h2 className="section-title">
                        Правила работы и <span>ограничения</span>:
                    </h2>
                    <p className="section-subtitle">
                        Я работаю на измеримый результат в сжатые сроки. Это требует серьезного отношения и с вашей стороны.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
                    <div className="outline-card bg-[#1e293b]/50 backdrop-blur-[1px]">
                        <h3 className="text-lg font-bold text-[#ff6200] mb-6">С кем я работаю (критерии):</h3>
                        <ul className="space-y-4 text-sm leading-relaxed">
                            <li className="flex gap-3">
                                <span className="text-[#ff6200] font-bold shrink-0">✓</span>
                                <div>
                                    <strong>100% ответственность за свою жизнь.</strong> Я не работаю с теми, кто находится в детской позиции ожидания волшебной таблетки или ждет, что я сделаю всё за него.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#ff6200] font-bold shrink-0">✓</span>
                                <div>
                                    <strong>Готовность встретиться с правдой.</strong> Многим людям комфортно находиться в самообмане. Я работаю только с теми, кто выбирает правду и готов увидеть реальные причины своих страхов.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#ff6200] font-bold shrink-0">✓</span>
                                <div>
                                    <strong>Смелость войти в свой страх.</strong> Наша психика защищается и избегает болезненных зон, но только выход на первопричину решает проблему. Для этого нужна ваша смелость.
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="outline-card bg-[#1e293b]/50 border-neutral-800 backdrop-blur-[1px]">
                        <h3 className="text-lg font-bold text-neutral-400 mb-6">С кем я НЕ работаю (ограничения):</h3>
                        <ul className="space-y-4 text-sm text-[#94a3b8] leading-relaxed">
                            <li className="flex gap-3">
                                <span className="text-neutral-600 font-bold shrink-0">✕</span>
                                <span>Лица моложе 20 и старше 50 лет.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-neutral-600 font-bold shrink-0">✕</span>
                                <span>Люди, имеющие психиатрические диагнозы или расстройства личности.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-neutral-600 font-bold shrink-0">✕</span>
                                <span>Женщины во время беременности на любом сроке.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-neutral-600 font-bold shrink-0">✕</span>
                                <span>Люди с химическими зависимостями (алкоголь, наркотики), а также запросы от третьих лиц.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <Link href="/rules" className="text-xs text-[#ff6200] hover:underline font-medium">
                        Читать полные условия и ограничения к прохождению программы →
                    </Link>
                </div>
            </section>

            {/* ⑫ FAQ (ЧАВО) */}
            <section className="section-padding bg-[#1e293b]/40 backdrop-blur-[2px] relative border-t border-b border-[#334155]" id="faq">
                <div className="max-w-3xl">
                    <span className="text-[#ff6200] font-semibold text-xs uppercase tracking-widest block mb-4">
                        Частые вопросы
                    </span>
                    <h2 className="section-title">
                        Отвечаю на <span>ваши вопросы</span>:
                    </h2>
                </div>

                <div className="max-w-4xl mt-12 space-y-4">
                    <div className={`faq-item ${faqOpen === 0 ? "open" : ""}`}>
                        <button className="faq-q" onClick={() => toggleFaq(0)}>
                            А вдруг гипноз на меня не подействует? <span>{faqOpen === 0 ? "–" : "+"}</span>
                        </button>
                        <div className="faq-a">
                            Гипнотический транс — это естественное состояние, в котором вы бываете каждый день (когда задумываетесь за рулем, читаете книгу или погружаетесь в мысли). Это не магия, а физиологическая особенность мозга. Проработка работает у всех психически здоровых людей.
                        </div>
                    </div>
                    <div className={`faq-item ${faqOpen === 1 ? "open" : ""}`}>
                        <button className="faq-q" onClick={() => toggleFaq(1)}>
                            Я не потеряю контроль над собой? <span>{faqOpen === 1 ? "–" : "+"}</span>
                        </button>
                        <div className="faq-a">
                            Исключено. Вы будете слышать каждое моё слово, полностью осознавать происходящее вокруг и сможете открыть глаза в любой момент. Гипнотерапия — это фокусировка внимания и глубокое расслабление, а не потеря сознания или воли.
                        </div>
                    </div>
                    <div className={`faq-item ${faqOpen === 2 ? "open" : ""}`}>
                        <button className="faq-q" onClick={() => toggleFaq(2)}>
                            Сколько сессий мне потребуется? <span>{faqOpen === 2 ? "–" : "+"}</span>
                        </button>
                        <div className="faq-a">
                            Обычно для стабильного результата требуется от 3 до 6 сессий. Изменения вы начнете замечать с первых встреч — нет необходимости ждать конца курса, чтобы понять, помогает метод или нет.
                        </div>
                    </div>
                    <div className={`faq-item ${faqOpen === 3 ? "open" : ""}`}>
                        <button className="faq-q" onClick={() => toggleFaq(3)}>
                            Я никогда не был у психотерапевтов — это нормально? <span>{faqOpen === 3 ? "–" : "+"}</span>
                        </button>
                        <div className="faq-a">
                            Да, большинство моих клиентов приходят ко мне без какого-либо опыта работы с психологами. Никакой специальной подготовки не требуется — на диагностике я задам все нужные вопросы и подробно объясню процесс.
                        </div>
                    </div>
                    <div className={`faq-item ${faqOpen === 4 ? "open" : ""}`}>
                        <button className="faq-q" onClick={() => toggleFaq(4)}>
                            Как проходит работа в онлайн-формате? <span>{faqOpen === 4 ? "–" : "+"}</span>
                        </button>
                        <div className="faq-a">
                            Работа проводится в Zoom. Эффективность онлайн-формата полностью идентична личному приему. Для этого вам понадобятся тихое место, где вас никто не побеспокоит, наушники с микрофоном и стабильное интернет-соединение.
                        </div>
                    </div>
                </div>
            </section>

            {/* ⑬ CTA FORM */}
            <section className="section-padding relative" id="cta">
                <div className="max-w-4xl mx-auto outline-card border-[#ff6200]/30 py-12 md:py-16 text-center bg-[#1e293b]/30 backdrop-blur-[1px]">
                    <h2 className="text-2xl md:text-4xl font-extrabold mb-4 tracking-tight">
                        Запишитесь на <span>бесплатную диагностику</span>
                    </h2>
                    <p className="text-[#94a3b8] text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                        Разберем вашу ситуацию за 45 минут в Zoom, найдем причины панических атак или тревожности и составим пошаговый план проработки.
                    </p>

                    {!isSuccess ? (
                        <form onSubmit={handleFormSubmit} className="max-w-md mx-auto space-y-4">
                            <input
                                type="text"
                                placeholder="Ваше имя"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-4 bg-[#0f172a]/90 border border-[#334155] focus:border-[#ff6200] outline-none rounded-[4px] text-white text-sm"
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Телефон или ник в Telegram"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-5 py-4 bg-[#0f172a]/90 border border-[#334155] focus:border-[#ff6200] outline-none rounded-[4px] text-white text-sm"
                                required
                            />
                            <button type="submit" className="btn-orange w-full cursor-pointer">
                                Отправить заявку →
                            </button>
                            <p className="text-[11px] text-neutral-400 text-center leading-normal pt-2">
                                Нажимая кнопку, вы принимаете условия{" "}
                                <Link href="/privacy" target="_blank" className="underline hover:text-[#ff6200]">
                                    Политики конфиденциальности
                                </Link>{" "}
                                и даете{" "}
                                <Link href="/personal-data" target="_blank" className="underline hover:text-[#ff6200]">
                                    Согласие на обработку ПД
                                </Link>.
                            </p>
                        </form>
                    ) : (
                        <div className="text-xl md:text-2xl font-bold text-[#ff6200]">
                            Заявка принята! <br />
                            <span className="text-white text-sm md:text-base font-normal mt-2 block">
                                Данил свяжется с вами в Telegram в ближайшее время.
                            </span>
                        </div>
                    )}
                </div>
            </section>

            {/* ⑭ КОНТАКТЫ И СОЦСЕТИ */}
            <section className="pb-16 pt-4 relative px-[6%]" id="contacts">
                <div className="max-w-2xl mx-auto outline-card border-neutral-800 bg-[#1e293b]/60 backdrop-blur-[2px] py-8 px-6 text-center">
                    <h3 className="text-lg font-bold mb-2">Мои контакты и социальные сети</h3>
                    <p className="text-xs text-[#94a3b8] mb-6">
                        Вы можете написать мне лично или следить за публикациями:
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm mb-6">
                        <a 
                            href="https://t.me/Timotheos_D" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-white hover:text-[#ff6200] transition-colors border border-neutral-800 bg-[#0f172a] px-4 py-2 rounded-[4px]"
                        >
                            <Send className="size-4" />
                            <span>Telegram</span>
                        </a>
                        <a 
                            href="https://vk.ru/timotheos_d" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-white hover:text-[#ff6200] transition-colors border border-neutral-800 bg-[#0f172a] px-4 py-2 rounded-[4px]"
                        >
                            <Globe className="size-4" />
                            <span>ВКонтакте</span>
                        </a>
                        <a 
                            href="https://www.youtube.com/@Timotheos_D" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-white hover:text-[#ff6200] transition-colors border border-neutral-800 bg-[#0f172a] px-4 py-2 rounded-[4px]"
                        >
                            <Youtube className="size-4" />
                            <span>YouTube</span>
                        </a>
                        <a 
                            href="https://www.instagram.com/timotheos_hyp" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-white hover:text-[#ff6200] transition-colors border border-neutral-800 bg-[#0f172a] px-4 py-2 rounded-[4px]"
                        >
                            <Instagram className="size-4" />
                            <span>Instagram</span>
                        </a>
                    </div>

                    {/* Строгий текстовый дисклеймер под контактами */}
                    <div className="text-[11px] text-neutral-500 pt-4 border-t border-[#334155]">
                        Не является медицинским вмешательством или медицинской услугой.
                    </div>
                </div>
            </section>
        </div>
    );
}
