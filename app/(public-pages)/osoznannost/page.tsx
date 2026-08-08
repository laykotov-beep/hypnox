import { siteConfig } from "@/data/site-config";
import { BookOpenIcon, ClockIcon, UserIcon, ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const metadata = {
    title: "Технология осознанности: Метод Молодого Будды",
    description: "Пошаговое руководство по тесту 16 ассоциаций Юнга. Раскопай свои панические атаки и психологические блоки самостоятельно.",
};

export default function OsoznannostPage() {
    return (
        <div className="min-h-screen bg-[#0f172a] py-32 relative overflow-hidden">
            {/* Background Glow Blob */}
            <div className="absolute top-20 -z-50 left-1/4 size-96 bg-[#C8922A] blur-[120px] opacity-25"></div>
            <div className="absolute bottom-20 -z-50 right-1/4 size-96 bg-[#C8922A]/80 blur-[130px] opacity-20"></div>

            <div className="max-w-3xl mx-auto px-6">
                {/* Article Header */}
                <header className="text-center border-b border-[#334155]/80 pb-8 mb-10">
                    <span className="inline-flex items-center gap-1 text-[#ff6200] font-semibold tracking-wider text-xs uppercase mb-3">
                        <BookOpenIcon className="size-3.5" />
                        Практика самопознания
                    </span>
                    <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#F0E8D8] mt-2">
                        Технология осознанности
                    </h1>
                    <p className="text-lg text-[#ff6200] font-medium font-mono tracking-wide mt-2">
                        Метод Молодого Будды
                    </p>
                    
                    {/* Meta info */}
                    <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-[rgba(240,232,216,0.5)]">
                        <span className="flex items-center gap-1.5">
                            <ClockIcon className="size-4 text-[#ff6200]" />
                            ⏱️ 7 минут чтения
                        </span>
                        <span className="flex items-center gap-1.5">
                            <UserIcon className="size-4 text-[#ff6200]" />
                            👤 Автор: {siteConfig.brand.name}
                        </span>
                    </div>
                </header>

                {/* Article Body */}
                <div className="text-[#F0E8D8]/90 leading-relaxed text-[1.05rem] space-y-6">
                    <p className="text-lg md:text-xl text-[#F0E8D8] font-medium border-l-4 border-[#ff6200] pl-5 my-8 leading-relaxed">
                        Благодаря этой технике ты придешь к осознанию того, что тебя гложет, и приступишь к устранению своих психологических проблем.
                    </p>
                    
                    <p>
                        Нужны листок бумаги и ручка. На листе бумаги сверху посередине нужно написать название клетки, с которой упал (или любой другой клетки, которую ты хочешь разобрать), и нарисовать следующую табличку (цифры писать не нужно):
                    </p>
                    
                    <figure className="my-8 p-6 bg-[#1e293b] border border-[#334155]/80 rounded-2xl shadow-xs flex flex-col items-center">
                        <Image 
                            src="/img/jung-table-1.png" 
                            alt="Таблица 16 ассоциаций Юнга — пустой шаблон"
                            width={700}
                            height={400}
                            className="rounded-xl border border-[#334155] max-w-full height-auto"
                        />
                        <figcaption className="mt-3 text-sm text-[rgba(240,232,216,0.5)] italic">
                            Шаблон для заполнения 16 ассоциаций
                        </figcaption>
                    </figure>

                    <p>
                        В качестве примера возьмём клетку <strong className="font-semibold text-[#F0E8D8]">«ЖАДНОСТЬ»</strong>.
                    </p>
                    <p>
                        Дальше попробуй это слово «на вкус». Какие ассоциации оно у тебя вызывает?
                    </p>
                    <p>
                        Теперь быстро, особенно не задумываясь, впиши в первый (левый) столбец таблицы 16 ассоциаций, связанных со словом «ЖАДНОСТЬ» (твоей клеткой).
                    </p>
                    <p>
                        Это может быть любое слово, словосочетание, крылатое выражение, междометие... И совершенно не обязательно связанное по смыслу с основным словом «ЖАДНОСТЬ».
                    </p>

                    <div className="my-8 p-6 bg-[#1e293b] border-l-4 border-[#ff6200] rounded-r-2xl border-t border-r border-b border-[#334155] text-[#F0E8D8]/80">
                        <p className="font-semibold text-[#F0E8D8] text-[1.1rem] mb-2">
                            Справились? Отлично!
                        </p>
                        <p className="mb-3">
                            Дальше не читай, пока это не сделаешь. А то знаю я тебя: главное — это текст по диагонали пробежать и побежать дальше. Не делай так, а то опять получишь все как всегда — пшик на постном масле, а я от тебя услышу слова <em>«Лила не работает»</em>. Мысль должна завершаться действием.
                        </p>
                        <p>
                            Ведь если ты вроде бы всё понимаешь, но ничего не делаешь, значит, это всего лишь иллюзия понимания, а ты сам от этого ещё далек. Теперь у тебя есть ценный критерий понимания: если он не выполнен, значит — это иллюзия.
                        </p>
                    </div>

                    <p>
                        После того, как мы избавились от иллюзий и все же выполнили это простое задание — написали 16 ассоциаций, которые первыми пришли в голову на исследуемое слово, идем дальше и заполняем второй столбец.
                    </p>
                    <p>
                        Заполняется он тоже просто — теперь соедини первое слово со вторым, третье с четвертым, пятое с шестым и т. д. и впиши во второй слева столбик <strong className="font-semibold text-[#F0E8D8]">ключевую ассоциацию</strong>, выведенную из пары слов.
                    </p>
                    
                    <span className="block text-[#ff6200] font-semibold font-mono tracking-wider text-xs uppercase mt-8 mb-2">
                        Пример:
                    </span>
                    <figure className="my-4 p-6 bg-[#1e293b] border border-[#334155]/80 rounded-2xl shadow-xs flex flex-col items-center">
                        <Image 
                            src="/img/jung-table-2.png" 
                            alt="Пример слияния пар слов"
                            width={700}
                            height={250}
                            className="rounded-xl border border-[#334155] max-w-full height-auto"
                        />
                        <figcaption className="mt-3 text-sm text-[rgba(240,232,216,0.5)] italic">
                            Пример объединения слов в пары
                        </figcaption>
                    </figure>

                    <p>
                        К слову, ассоциация — это не умозаключение. То есть ассоциация может быть любой, совершенно не обязательно связанной с предыдущими словами логически. Самое главное здесь — это почувствовать, что именно это слово, и никакое другое, выскакивает из подсознания как объединяющее эту пару слов.
                    </p>
                    <p>
                        Итак, во втором столбике у тебя появилось 8 слов.
                    </p>
                    <p>
                        Следующий этап (уже догадались?) — снова соедини первое слово со вторым, третье с четвертым и так далее и точно так же впиши в третий столбик ключевые ассоциации. Теперь их будет 4.
                    </p>
                    <p>
                        И дальше, как нетрудно догадаться, снова объедини слова, снова выведи ассоциации (всего 2). И наконец, путем объединения двух последних слов у тебя получается итоговая ассоциация. То, с чем у тебя ассоциируется слово «ЖАДНОСТЬ» (твое исследуемое слово).
                    </p>

                    <span className="block text-[#ff6200] font-semibold font-mono tracking-wider text-xs uppercase mt-8 mb-2">
                        Общая расшифровка твоей таблицы:
                    </span>
                    <figure className="my-4 p-6 bg-[#1e293b] border border-[#334155]/80 rounded-2xl shadow-xs flex flex-col items-center">
                        <Image 
                            src="/img/jung-table-3.png" 
                            alt="Общая расшифровка пяти столбцов таблицы"
                            width={700}
                            height={400}
                            className="rounded-xl border border-[#334155] max-w-full height-auto"
                        />
                        <figcaption className="mt-3 text-sm text-[rgba(240,232,216,0.5)] italic">
                            Значение каждого столбца таблицы ассоциаций
                        </figcaption>
                    </figure>

                    <h2 className="text-2xl font-semibold text-[#F0E8D8] pt-8 pb-3 border-b border-[#334155]">
                        Анализируем первый столбец
                    </h2>
                    <p>
                        Первый столбец слов отражает сразу несколько моментов:
                    </p>
                    
                    <p>
                        <strong className="font-semibold text-[#F0E8D8]">1. Наш «уровень реальности».</strong> Это то, что заполняет нашу повседневную жизнь. На уровне реальности «обитают» наши «штампы», убеждения, не имеющие под собой серьезных оснований, но между тем влияющие на нашу жизнь.
                    </p>
                    <div className="my-4 p-5 bg-[#1e293b] border border-[#334155]/60 rounded-xl text-[#F0E8D8]/70 italic">
                        К примеру, большая часть женщин не видели мышей, но боятся их. Почему? Это штамп — «женщины боятся мышей», а раз я женщина, надо бояться.
                    </div>

                    <p>
                        <strong className="font-semibold text-[#F0E8D8]">2. На первом уровне нашего теста также очень хорошо заметна стратегия получения того, что мы исследуем.</strong> В нашем примере — стратегия жадности.
                    </p>
                    <ul className="list-none space-y-3 pl-4 my-4">
                        <li className="relative pl-6 text-[#F0E8D8]/80">
                            <span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>
                            Кто-то честный трудяга и его слова: <em>«Работать, пахать, тяжело, устал, не дают, начальник, зарплата...»</em>
                        </li>
                        <li className="relative pl-6 text-[#F0E8D8]/80">
                            <span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>
                            А кто-то считает, что деньги должны валиться ему с неба: <em>«хочу, дайте, банк, яхта, самолет, круиз, наследство...»</em>
                        </li>
                    </ul>
                    <p>
                        Первый человек из моего примера, скорее всего, так и будет тяжело и добросовестно работать всю жизнь. Но случись так, что в его жизнь придут легкие деньги (допустим, наследство получит), он не будет знать, что с ними делать, и «с горя» заболеет или запьет.
                    </p>
                    <p>
                        Второй же так и будет ожидать у моря погоды, злиться, что яхты все не приплывают, обижаться на мир. Но вряд ли ему придет в голову, что деньги можно просто заработать.
                    </p>
                    <p>
                        Проанализируй, как у тебя обстоят дела с твоей клеткой.
                    </p>

                    <p>
                        <strong className="font-semibold text-[#F0E8D8]">3. Также первый столбик слов позволяет оценить уровень пессимизма — оптимизма по отношению к твоей ситуации.</strong>
                    </p>
                    <p>
                        Чтобы его определить, прочитай 16 слов и постарайся оценить — по мере приближения к концу слова становятся более оптимистическими или менее?
                    </p>
                    
                    <span className="block text-[#ff6200] font-semibold font-mono tracking-wider text-xs uppercase mt-8 mb-2">
                        Пример:
                    </span>
                    <figure className="my-4 p-6 bg-[#1e293b] border border-[#334155]/80 rounded-2xl shadow-xs flex flex-col items-center">
                        <Image 
                            src="/img/jung-table-4.png" 
                            alt="Пример оценки вектора оптимизма"
                            width={700}
                            height={400}
                            className="rounded-xl border border-[#334155] max-w-full height-auto"
                        />
                        <figcaption className="mt-3 text-sm text-[rgba(240,232,216,0.5)] italic">
                            Анализ вектора оптимизма
                        </figcaption>
                    </figure>

                    <p>
                        Если уровень оптимизма идет вверх — хорошо. Значит, в каком бы положении ты ни был(а) сейчас, ты все преодолеешь. Ты на верном пути, и у тебя все будет хорошо.
                    </p>
                    <p>
                        Если уровень оптимизма идет вниз — плохо. Но я надеюсь, что благодаря результатам ты пересмотришь некоторые свои убеждения и своевременно добьешься успеха.
                    </p>

                    <p>
                        <strong className="font-semibold text-[#F0E8D8]">4. Следующее, что мы анализируем в первом столбце, — это индуцированные (навязанные) нам страхи и убеждения.</strong> Иногда их еще называют «вирусами сознания». Это то, что ты почему-то взял на вооружение, хотя это не имеет к тебе никакого отношения.
                    </p>
                    <p>
                        В нашем сознании витает просто тьма ложных и чужих установок. Мы пропитаны насквозь чужими идеями, планами, мотивами и страхами. Сейчас нам предстоит сложная задачка — выловить в своем тесте эти чужие заморочки.
                    </p>
                    <p>
                        Я просил писать этот тест от руки на листке бумаги. И это очень важно именно для того, чтобы обнаружить «чужих».
                    </p>

                    <blockquote className="my-8 p-6 bg-[#1e293b] border-l-4 border-[#ff6200] rounded-r-2xl border-t border-r border-b border-[#334155]/80 text-[#F0E8D8]/70 italic">
                        <strong className="font-semibold text-[#F0E8D8] not-italic block mb-1">Интересно:</strong>
                        написанные от руки «слова-вирусы» люди нередко выделяют при помощи скрытых знаков (ошибки, помарки, слово написано с большой буквы, а все остальные — с маленькой или, наоборот, слово написано мельче или крупнее).
                    </blockquote>

                    <p>
                        Но анализ написанного от руки — не единственный способ обнаружения «чужих». Сделай еще следующее — прочитай первый столбец вслух, быстро, на одном дыхании, стараясь четко произносить слова и отслеживая свои эмоции и телесные ощущения.
                    </p>
                    <p>
                        Скорее всего, на каком-то слове в тебе поднимется волна несогласия, как будто это написал не ты. Возможно, ты даже почувствуешь энергетический спад, мгновенную усталость и апатию.
                    </p>
                    <p>
                        <em>Обнаружив в своем списке мыслеформы-вирусы, подумай об их происхождении.</em> Возможно, вспомнится назидательный взгляд старой учительницы, наставления папы и увещевания бабушек и дедушек. Но, как ни странно, чаще всего нам всем вспоминается мама. Вот кто, в основном, закладывает всё в нашу голову.
                    </p>
                    <p>
                        Теперь, когда ты понял, откуда у тебя это взялось и, возможно, даже вспомнил, сколько всего пришлось из-за этого потерять или не сделать, — откажись от этого слова-убеждения.
                    </p>
                    <p>
                        Как? Да просто зачеркни и на его месте напиши новое. Любое слово, не обязательно близкое по смыслу, но выбранное лично тобой.
                    </p>

                    <h2 className="text-2xl font-semibold text-[#F0E8D8] pt-8 pb-3 border-b border-[#334155]">
                        Переходим к анализу второго столбца
                    </h2>
                    <p>
                        Второй столбец — это уровень разума. Это то, что я об этом думаю. Поясню... Дело в том, что большинство людей о своих проблемах не думают вообще. Они в них купаются, живут ими, переживают о них, много разговаривают, но крайне мало раздумывают. А зря... Иногда хороший, крепкий, безэмоциональный анализ дал бы куда больше, чем часы волнительных разговоров.
                    </p>
                    <p>
                        На этом уровне вылезают лично твои ограничивающие убеждения.
                    </p>
                    
                    <span className="block text-[#ff6200] font-semibold font-mono tracking-wider text-xs uppercase mt-8 mb-2">
                        Пример:
                    </span>
                    <ul className="list-none space-y-2 pl-4 my-4">
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Не уверен</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Равенство</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Возраст</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Просить плохо</li>
                    </ul>
                    <p>
                        В расшифровке это бы звучало так:
                    </p>
                    <ul className="list-none space-y-2 pl-4 my-4">
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Это не получится именно у меня.</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>У меня недостаточно образования, стартового капитала, опыта.</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Не тот возраст, уже поздно... И т. д.</li>
                    </ul>
                    <p>
                        Проанализируй второй столбец своего теста и найди в нем ограничивающие убеждения, препятствия. Если они есть, обдумай их, задав вопрос: <strong className="font-semibold text-[#F0E8D8]">«А почему я считаю, что это так?»</strong>
                    </p>
                    <p>
                        Каждый раз задавай себе уточняющий вопрос, пока не убедишься в том, что пришёл(ла) к абсурду. Поймав себя на абсурдности доводов, посмейся над ними и расстанься с убеждением, как с вышедшими из моды ботинками.
                    </p>
                    
                    <p>
                        Вот пример типичного диалога терапевта с человеком, застрявшем на своем убеждении:
                    </p>

                    {/* Premium Chat Dialogue Section */}
                    <div className="my-8 p-6 md:p-8 bg-[#1e293b] border border-[#334155]/60 rounded-3xl flex flex-col gap-4 shadow-inner">
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p className="font-medium text-[#F0E8D8]">Убеждение: «У меня уже не тот возраст».</p>
                            <p className="mt-1">А какой «тот» возраст?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Ну, 20 лет.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>Когда тебе было 20 лет, что ты умел делать?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Ничего.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>А сейчас?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Сейчас умею, у меня образование, опыт.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>Так почему ты считаешь, что возраст не тот?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Здоровье не то.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>А что значит, «то» здоровье?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Молодой.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>В твоем роду были богатые люди?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Да, прадед был очень богат, он вернулся в 40 лет с рудников, открыл лавку, стал купцом...</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>А сколько было лет деду, когда он начал, и было ли у него крепкое здоровье?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Да, нет, с рудников вернулся, совсем больной был.</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border-l-4 border-[#ff6200] self-start rounded-bl-sm text-[#F0E8D8]/90">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[#F0E8D8] mb-1">Терапевт</span>
                            <p>Значит, дело не в здоровье и не в возрасте?</p>
                        </div>
                        <div className="p-4 rounded-2xl max-w-[85%] text-[0.95rem] leading-relaxed shadow-xs bg-[#1e293b] border border-[#334155]/60 self-end rounded-br-sm text-[#F0E8D8]/80">
                            <span className="block font-semibold text-xs uppercase tracking-wider text-[rgba(240,232,216,0.5)] mb-1">Клиент</span>
                            <p>Получается, что да...</p>
                        </div>
                    </div>

                    <p>
                        Вот такой диалог с самой собой нужно провести на каждое ограничивающее убеждение. Лучше, если диалог будет вестись письменно.
                    </p>

                    <h2 className="text-2xl font-semibold text-[#F0E8D8] pt-8 pb-3 border-b border-[#334155]">
                        Разбираем третий столбец: В чем причина?
                    </h2>
                    <p>
                        Третий столбец — это уровень чувств. На нем видны наши «эмоциональные крючки». «Хвосты» прошлого, страхи, причины эмоциональных конфликтов.
                    </p>
                    
                    <blockquote className="my-8 p-6 bg-[#1e293b] border-l-4 border-[#ff6200] rounded-r-2xl border-t border-r border-b border-[#334155]/80 text-[#F0E8D8]/70 italic">
                        <strong className="font-semibold text-[#F0E8D8] not-italic block mb-1">Интересно:</strong>
                        Из слов третьего столбца обычно можно составить выражение, которое можно использовать, как некий «слоган» или девиз.
                    </blockquote>
                    
                    <p>
                        Поиграй словами и составь словосочетание. Иногда это ну просто призыв к действию, хоть пиши большими буквами и вешай на стену. А иногда — квинтэссенция внутренних переживаний.
                    </p>
                    <p>
                        <em>Например:</em>
                    </p>
                    <ul className="list-none space-y-2 pl-4 my-4">
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Цель</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Уверенность</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Работа</li>
                        <li className="relative pl-6 text-[#F0E8D8]/80"><span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>Удача</li>
                    </ul>
                    <p>
                        Слоган может получиться следующим: <strong className="font-semibold text-[#F0E8D8]">«Моя цель дает уверенность, что работа принесет удачу»</strong>.
                    </p>

                    <h2 className="text-2xl font-semibold text-[#F0E8D8] pt-8 pb-3 border-b border-[#334155]">
                        Анализ четвертого и пятого столбцов — ключ к себе
                    </h2>
                    <p>
                        Что для тебя эти последние, ключевые слова? Подумай об этом.
                    </p>
                    <p>
                        Там могут «выскочить» ключевые страхи, истинные, а не надуманные причины проблем, а также — подлинные мотивы. Если смысл слов-ключей далек от ассоциируемого понятия (в нашем с тобой случае это — жадность), корень проблемы лежит в сферах и плоскостях, далеких от жадности как таковой.
                    </p>
                    <p>
                        А значит, денежная ситуация не наладится до тех пор, пока не будет проработана и решена истинная проблема. Как правило, она органично завязана на одном из трех:
                    </p>
                    <ol className="list-decimal pl-6 space-y-2 my-4 text-[#F0E8D8]/80">
                        <li>проблема детско-родительских отношений;</li>
                        <li>самооценка;</li>
                        <li>система ценностей.</li>
                    </ol>

                    <p>
                        А теперь возьми лист бумаги и нарисуй последнее слово.
                    </p>
                    <ul className="list-none space-y-2 pl-4 my-4">
                        <li className="relative pl-6 text-[#F0E8D8]/80">
                            <span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>
                            Если оно хорошее — сохрани рисунок. Это твой энергетический ресурс.
                        </li>
                        <li className="relative pl-6 text-[#F0E8D8]/80">
                            <span className="absolute left-0 top-2.5 size-2 rounded-full bg-[#C8922A]"></span>
                            Если плохое — посмотри на него какое-то время, попрощайся и торжественно сожги.
                        </li>
                    </ul>
                    <p className="pt-4 border-t border-[#334155]/60 text-[rgba(240,232,216,0.5)] italic">
                        Работа с тестом на этом закончена. Надеюсь, она подвела тебя к нескольким полезным открытиям.
                    </p>
                </div>

                {/* Premium High-Converting CTA Box */}
                <div className="my-16 p-8 md:p-12 bg-[#1e293b] border border-[#334155] border border-[#334155]/80 rounded-3xl text-center shadow-lg relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 size-48 bg-[#C8922A]/10 blur-3xl opacity-35 -z-10"></div>
                    <div className="absolute -left-10 -top-10 size-48 bg-[#C8922A]/5 blur-3xl opacity-25 -z-10"></div>
                    
                    <h3 className="text-2xl md:text-3xl font-semibold text-[#F0E8D8] mb-4 tracking-tight">
                        Что делать с тем, что раскопал тест?
                    </h3>
                    <p className="color-slate-600 text-[1.025rem] max-w-xl mx-auto mb-8 leading-relaxed">
                        Ограничивающие убеждения, детские обиды и страхи бесполезно просто «знать». Твой мозг годами выстраивал эти защитные барьеры, и он не откажется от них сам по себе. 
                        Если ты нашел вирусы мышления, мешающие расти в доходах или выходить на улицу без паники — давай разберем их вместе.
                    </p>
                    <Link 
                        href="#modal-trigger-or-link" 
                        className="bg-[#C8922A] hover:bg-[#A8741A] text-[#0E0B14] font-semibold rounded-[2px] px-9 h-12 inline-flex items-center transition-all hover:scale-[1.02] shadow-md ring-offset-2 ring-1 ring-[#C8922A] font-medium text-sm gap-1.5"
                    >
                        Разобрать мои блоки бесплатно
                        <ArrowRightIcon className="size-4" />
                    </Link>
                    <p className="text-xs text-slate-400 mt-4 block">
                        Разбор длится 30 минут в Zoom. Это бесплатно и ни к чему тебя не обязывает.
                    </p>
                </div>
            </div>
        </div>
    );
}
