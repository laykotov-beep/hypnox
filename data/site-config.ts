export type LinkItem = { label: string; href: string };
export type Cta = { label: string; href: string };
export type FeatureItem = {
    title: string;
    description: string;
    icon: "automation" | "security" | "customization";
};
export type PricingPlan = {
    name: string;
    monthlyPrice: number;
    mostPopular?: boolean;
    features: string[];
};
export type Testimonial = {
    name: string;
    handle: string;
    image: string;
    quote: string;
};
export type FooterColumn = { title: string; links: LinkItem[] };

export type SiteConfig = {
    brand: {
        name: string;
        domain: string;
        description: string;
        iconPath: string;
        iconAlt: string;
    };
    seo: {
        titleDefault: string;
        titleTemplate: string;
        keywords: string[];
        locale: string;
        canonical: string;
    };
    analytics: { googleAnalyticsId: string };
    banner: { enabled: boolean; badge: string; text: string };
    nav: { links: LinkItem[]; primaryCta: Cta; secondaryCta: Cta };
    hero: {
        ratingText: string;
        titlePrefix: string;
        titleHighlight: string;
        titleSuffix: string;
        description: string;
        primaryCta: Cta;
        secondaryCta: Cta;
        trustedByText: string;
        avatarImages: string[];
        showPartnerLogos: boolean;
    };
    features: {
        badge: string;
        title: string;
        description: string;
        image: string;
        items: FeatureItem[];
    };
    team: {
        titleLine1: string;
        titleLine2: string;
        description: string;
        button: Cta;
        image: string;
    };
    testimonials: {
        badge: string;
        title: string;
        description: string;
        items: Testimonial[];
    };
    pricing: {
        badge: string;
        title: string;
        description: string;
        yearlyDiscountPercent: number;
        plans: PricingPlan[];
    };
    ctaSection: { text: string; button: Cta };
    footer: {
        columns: FooterColumn[];
        socialLinks: LinkItem[];
        tagline: string;
        copyrightText: string;
        credit: { label: string; href: string };
    };
};

export const siteConfig: SiteConfig = {
    brand: {
        name: "Данил Тимощенко",
        domain: "https://mind-reset.ru",
        description:
            "Холистическая гипнотерапия: свобода от панических атак и страхов на уровне подсознания за 2 месяца с юридической гарантией.",
        iconPath: "/assets/brand/icon.png",
        iconAlt: "Данил Тимощенко логотип",
    },
    seo: {
        titleDefault: "Данил Тимощенко — Свобода от панических атак и страха в метро",
        titleTemplate: "%s | Данил Тимощенко",
        keywords: [
            "Данил Тимощенко",
            "панические атаки",
            "страх метро",
            "агорафобия",
            "лечение панических атак",
            "гипнотерапевт",
            "гипноз",
            "цепочка тревоги",
        ],
        locale: "ru_RU",
        canonical: "https://mind-reset.ru",
    },
    analytics: {
        googleAnalyticsId: "",
    },
    banner: {
        enabled: true,
        badge: "США",
        text: "Сертифицированное обучение и клиническая практика",
    },
    nav: {
        links: [
            { href: "#features", label: "Симптомы" },
            { href: "#team", label: "Обо мне" },
            { href: "#testimonials", label: "Отзывы" },
            { href: "#pricing", label: "Условия" },
        ],
        primaryCta: { label: "Разбор цепочки ПА", href: "#" },
        secondaryCta: { label: "Отзывы в Telegram", href: "https://t.me/Timotheos_feedback/8" },
    },
    hero: {
        ratingText: "Гарантия результата прописана в договоре",
        titlePrefix: "Твое тело сжимается от страха в",
        titleHighlight: "метро, пробке или лифте?",
        titleSuffix: "",
        description:
            "Хватит зависеть от адреналиновых штормов, судорожно мерить пульс и планировать «маршруты побега». Мы перепишем сбитый код безопасности в твоем подсознании за 2 месяца.",
        primaryCta: { label: "Разобрать мою панику бесплатно", href: "#" },
        secondaryCta: { label: "Отзывы в Telegram", href: "https://t.me/Timotheos_feedback/8" },
        trustedByText: "Специалист сертифицирован в США",
        avatarImages: [
            "/assets/images/avatars/avatar-1.svg",
            "/assets/images/avatars/avatar-2.svg",
            "/assets/images/avatars/avatar-3.svg",
            "/assets/images/avatars/avatar-4.svg",
            "/assets/images/avatars/avatar-5.svg",
        ],
        showPartnerLogos: false,
    },
    features: {
        badge: "Симптомы",
        title: "Вам знаком этот кошмар наяву?",
        description:
            "Панический приступ блокирует нормальную жизнь и сжимает её до размеров квартиры. Вот как это проявляется в реальности:",
        image: "/assets/images/features/group-image-1.svg",
        items: [
            {
                title: "«Ловушка» в вагоне",
                description:
                    "Двери закрываются, поезд трогается, и вдруг сжимает горло. Сердце колотится на 150 ударах. Кажется, что сейчас задохнешься, упадешь посреди вагона, сойдешь с ума, и никто не поможет.",
                icon: "security",
            },
            {
                title: "Сужение жизни до квартиры",
                description:
                    "Твой мир сжался до безопасного радиуса вокруг дома. Ты не ездишь в метро, избегаешь пробок, авиаперелетов и торговых центров. Без сопровождения близких выходить на улицу страшно.",
                icon: "customization",
            },
            {
                title: "Аптечка как талисман",
                description:
                    "В кармане всегда лежит успокоительное или бутылка воды. Ты постоянно измеряешь пульс, прислушиваешься к каждому стуку сердца и боишься оставаться наедине со своими мыслями.",
                icon: "automation",
            },
        ],
    },
    team: {
        titleLine1: "«Я знаю твою боль, потому что",
        titleLine2: "сам жил в этом аду»",
        description:
            "Меня зовут Данил Тимощенко. Я сертифицирован в США, учился у профессора психофизиологии доктора Дмитрия Коршевнюка. Но главное не дипломы. Главное то, что я сам прошел путь от постоянной тревоги, паники и скорой помощи под окнами к спокойной, свободной и продуктивной жизни. Я знаю, как этот страх ломает планы и забирает деньги. Мы зайдем в твою психику и вычистим корень паники раз и навсегда.",
        button: { label: "Канал в Telegram", href: "https://t.me/mind_heath" },
        image: "/assets/images/team/team-meeting-image.svg",
    },
    testimonials: {
        badge: "Отзывы",
        title: "Результаты тех, кто вернул свою свободу",
        description:
            "Реальные истории клиентов, которые избавились от панических атак и агорафобии:",
        items: [
            {
                image: "/assets/images/avatars/avatar-1.svg",
                name: "Дмитрий",
                handle: "@dmitry_p",
                quote:
                    "За 2 месяца работы полностью ушли панические атаки в метро. Раньше не мог проехать и одной станции без ужаса, сейчас езжу абсолютно спокойно и без таблеток.",
            },
            {
                image: "/assets/images/avatars/avatar-2.svg",
                name: "Екатерина",
                handle: "@katya_m",
                quote:
                    "Страх упасть в обморок перед толпой больше не беспокоит. Проработали детскую психотравму, жизнь вернулась в нормальное русло. Огромное спасибо!",
            },
            {
                image: "/assets/images/avatars/avatar-3.svg",
                name: "Артем",
                handle: "@artem_k",
                quote:
                    "Выбросил аптечку из кармана. Раньше постоянно измерял пульс и боялся оставаться один дома. Метод гипнотерапии Данила реально работает.",
            },
            {
                image: "/assets/images/avatars/avatar-4.svg",
                name: "Мария",
                handle: "@mashaa",
                quote:
                    "Свобода! Наконец-то съездила в торговый центр без сопровождения близких. Для меня это огромная победа после 3 лет изматывающей агорафобии.",
            },
        ],
    },
    pricing: {
        badge: "Условия работы",
        title: "Простые и прозрачные условия",
        description:
            "Мы работаем на результат, который фиксируется юридически. Выбирай подходящий формат:",
        yearlyDiscountPercent: 0,
        plans: [
            {
                name: "Разбор",
                monthlyPrice: 0,
                features: [
                    "30 минут в Zoom",
                    "Разбор цепочки ПА по секундам",
                    "Поиск запускающего триггера",
                    "Диагностика сбоя подсознания",
                    "Рекомендации по выходу",
                ],
            },
            {
                name: "Терапия до результата",
                monthlyPrice: 50000,
                mostPopular: true,
                features: [
                    "2 месяца индивидуальной работы",
                    "Поиск ядра страха в глубокой регрессии",
                    "Удаление сбоя в подсознании",
                    "Юридический договор с гарантией",
                    "Полный возврат денег, если не помогу",
                    "Поддержка в мессенджерах между сессиями",
                ],
            },
        ],
    },
    ctaSection: {
        text: "Запишись на бесплатный разбор твоей цепочки паники. Хватит прятаться дома и ждать следующего приступа.",
        button: { label: "Заполнить анкету", href: "#" },
    },
    footer: {
        columns: [
            {
                title: "Связь",
                links: [
                    { label: "Telegram Данила", href: "https://t.me/Timotheos_D" },
                    { label: "Канал Mind Health", href: "https://t.me/mind_heath" },
                ],
            },
            {
                title: "Материалы",
                links: [
                    { label: "Технология осознанности", href: "/osoznannost" },
                    { label: "Отзывы клиентов", href: "https://t.me/Timotheos_feedback/8" },
                ],
            },
            {
                title: "Документы",
                links: [
                    { label: "Политика конфиденциальности", href: "/privacy" },
                    { label: "Обработка персональных данных", href: "/personal-data" },
                    { label: "Публичная оферта", href: "/offer" },
                ],
            },
        ],
        socialLinks: [
            { label: "telegram", href: "https://t.me/Timotheos_D" },
        ],
        tagline:
            "Холистический гипнотерапевт Данил Тимощенко. Устранение панических атак на уровне подсознания.",
        copyrightText: "© 2026 Данил Тимощенко. ИНН 616617019502",
        credit: {
            label: "",
            href: "",
        },
    },
};
