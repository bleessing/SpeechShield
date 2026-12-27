import {FAQ, SPORNYE} from '../pages/zapretki-tvicha/faq.ts';

export const SITE = 'https://speechshield.ru';

export interface PageSeo {
    title: string;
    description: string;
    image?: string;
    type?: 'website' | 'article';
    noindex?: boolean;
    schemas?: object[];
}

const question = ({q, a}: { q: string; a: string }) =>
    ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}});
const faq = (items: { q: string; a: string }[]) =>
    ({'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(question)});
const crumbs = (name: string, path: string) => ({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE}/`},
        {'@type': 'ListItem', position: 2, name, item: SITE + path},
    ],
});

export const PAGES: Record<string, PageSeo> = {
    '/': {
        title: 'SpeechShield — защита стрима от запреток | Работает с OBS',
        description: 'SpeechShield — приложение для Windows, которое заглушает запретки на стриме в реальном времени. Работает с OBS. Защита Twitch и YouTube от бана. Скачать бесплатно.',
        schemas: [
            {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "SpeechShield",
                "description": "Приложение для Windows, которое автоматически фильтрует запретки на стриме через OBS в реальном времени. Защита канала на Twitch и YouTube от бана за мат.",
                "url": "https://speechshield.ru/",
                "applicationCategory": "MultimediaApplication",
                "operatingSystem": "Windows",
                "offers": [
                    {"@type": "Offer", "price": "0", "priceCurrency": "RUB", "name": "Free", "description": "20 часов в месяц"},
                    {"@type": "Offer", "price": "299", "priceCurrency": "RUB", "name": "Стандарт", "description": "Для активных стримеров"},
                    {"@type": "Offer", "price": "499", "priceCurrency": "RUB", "name": "Pro", "description": "Для профессионалов и студий"}
                ]
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "Как SpeechShield защищает стрим от запреток?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "SpeechShield использует AI-распознавание речи для обнаружения и автоматического заглушения запреток в реальном времени. Приложение интегрируется с OBS и работает незаметно для зрителей."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "SpeechShield работает с Twitch и YouTube?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Да, SpeechShield работает с любой стриминговой платформой — Twitch, YouTube, Discord и другими, так как фильтрация происходит на уровне OBS до отправки аудио."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "Есть ли бесплатный тариф?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Да, бесплатный тариф включает 20 часов фильтрации в месяц — достаточно, чтобы попробовать и оценить работу программы."
                        }
                    }
                ]
            }
        ],
    },
    '/instrukciya': {
        title: 'Инструкция SpeechShield: как установить и настроить — просто и по шагам',
        description: 'Простая пошаговая инструкция SpeechShield: как скачать, включить цензуру микрофона за 3 минуты и подключить OBS. Программа сама настроит задержку видео.',
        type: 'article',
        schemas: [
            {
                "@context": "https://schema.org",
                "@type": "HowTo",
                "name": "Как установить и настроить SpeechShield",
                "description": "Простая инструкция: установка, цензура микрофона и подключение к OBS.",
                "totalTime": "PT10M",
                "tool": [
                    {"@type": "HowToTool", "name": "SpeechShield"},
                    {"@type": "HowToTool", "name": "OBS Studio"},
                    {"@type": "HowToTool", "name": "Виртуальный аудиокабель (VB-CABLE / Voicemeeter)"}
                ],
                "step": [
                    {"@type": "HowToStep", "name": "Установить и пройти мастер", "text": "Скачайте установщик с сайта и запустите его. При первом запуске мастер проверит кабель, поможет выбрать микрофон и подключить OBS."},
                    {"@type": "HowToStep", "name": "Включить защиту", "text": "Выберите «Что чистим» и отметьте, есть ли камера. Нажмите большую кнопку «Включить защиту»."},
                    {"@type": "HowToStep", "name": "Поставить виртуальный кабель", "text": "Для стрима через OBS установите бесплатный VB-CABLE или Voicemeeter — программа найдёт его сама."},
                    {"@type": "HowToStep", "name": "Подключить OBS", "text": "Включите WebSocket в OBS и нажмите «Подключить OBS». Программа сама создаст источник чистого голоса, заглушит микрофон и выставит задержку видео на сцену."}
                ]
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "На каких системах работает SpeechShield?",
                        "acceptedAnswer": {"@type": "Answer", "text": "На Windows 10 и 11. При запуске программа просит разрешение Windows — это нужно для доступа к звуку."}
                    },
                    {
                        "@type": "Question",
                        "name": "Зачем нужна задержка и надо ли её настраивать вручную?",
                        "acceptedAnswer": {"@type": "Answer", "text": "Программе нужно 1–2 секунды, чтобы распознать слово и заглушить его, поэтому звук идёт с небольшой задержкой. Чтобы картинка совпала со звуком, нажмите «Подключить OBS» — SpeechShield сам добавит задержку видео на сцену, вручную считать ничего не нужно."}
                    },
                    {
                        "@type": "Question",
                        "name": "Нужен ли виртуальный кабель?",
                        "acceptedAnswer": {"@type": "Answer", "text": "Только для стрима через OBS. Чтобы просто проверить цензуру микрофона, кабель не нужен. Подойдёт любой бесплатный — VB-CABLE или Voicemeeter."}
                    },
                    {
                        "@type": "Question",
                        "name": "Чем платные планы лучше бесплатного?",
                        "acceptedAnswer": {"@type": "Answer", "text": "Бесплатно — цензура микрофона до 20 часов в месяц. Платные планы убирают лимит часов, чистят весь звук ПК (игра, Discord) и обрабатывают готовые файлы."}
                    },
                    {
                        "@type": "Question",
                        "name": "Как активировать ключ?",
                        "acceptedAnswer": {"@type": "Answer", "text": "В программе откройте «Лицензия → Активировать лицензию», вставьте ключ из письма и нажмите «Активировать»."}
                    }
                ]
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Главная", "item": "https://speechshield.ru/"},
                    {"@type": "ListItem", "position": 2, "name": "Инструкция", "item": "https://speechshield.ru/instrukciya"}
                ]
            }
        ],
    },
    '/zapretki-tvicha': {
        title: 'Запретки Твича 2026: список банвордов и проверка слова',
        description: 'Проверьте слово: запретка это на Твиче или нет. Список банвордов 2026, реальные баны русскоязычных стримеров, сроки и как обжаловать.',
        image: '/og/zapretki-tvicha.jpg',
        type: 'article',
        schemas: [
            {
                '@context': 'https://schema.org', '@type': 'Article',
                headline: 'Запретки Твича 2026: список банвордов и проверка слова',
                image: `${SITE}/og/zapretki-tvicha.jpg`,
                author: {'@type': 'Organization', name: 'SpeechShield', url: SITE},
                publisher: {'@type': 'Organization', name: 'SpeechShield', logo: {'@type': 'ImageObject', url: `${SITE}/siteLogo.svg`}},
                datePublished: '2026-04-24', dateModified: '2026-12-27',
                mainEntityOfPage: `${SITE}/zapretki-tvicha`,
            },
            faq([...SPORNYE, ...FAQ]),
            crumbs('Запретки Твича', '/zapretki-tvicha'),
        ],
    },
    '/oferta': {title: 'Публичная оферта | SpeechShield', description: 'Условия использования и оплаты SpeechShield.'},
    '/privacy': {title: 'Политика конфиденциальности | SpeechShield', description: 'Какие данные обрабатывает SpeechShield и как их защищает.'},
};

/** Оплата и несуществующие адреса: в поиске не нужны */
export const HIDDEN: PageSeo = {title: 'SpeechShield', description: 'Защита стрима от запреток.', noindex: true};
