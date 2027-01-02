import {HOME_FAQ} from '../components/faq/homeFaq.ts';
import {GUIDE_FAQ} from '../pages/instrukciya/faq.ts';
import {MIC_FAQ} from '../pages/mikrofon-obs/faq.ts';
import {SOUND_FAQ} from '../pages/zvuk-cenzury/sounds.ts';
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
                "description": "Приложение для Windows, которое автоматически фильтрует запретки на стриме через OBS в реальном времени. Помогает не получить бан за случайное слово на Twitch и YouTube.",
                "url": "https://speechshield.ru/",
                "applicationCategory": "MultimediaApplication",
                "operatingSystem": "Windows",
                "offers": [
                    {"@type": "Offer", "price": "0", "priceCurrency": "RUB", "name": "Бесплатный", "description": "20 часов в месяц"},
                    {"@type": "Offer", "price": "299", "priceCurrency": "RUB", "name": "Стандарт", "description": "Для активных стримеров"},
                    {"@type": "Offer", "price": "499", "priceCurrency": "RUB", "name": "Про", "description": "Для профессионалов и студий"}
                ]
            },
            faq(HOME_FAQ),
        ],
    },
    '/instrukciya': {
        title: 'Инструкция SpeechShield: как убрать мат на стриме в OBS',
        description: 'Инструкция с картинками: как установить SpeechShield, подключить OBS и микрофон, закрывать мат в Discord и добавлять свои слова.',
        type: 'article',
        schemas: [
            {
                '@context': 'https://schema.org', '@type': 'HowTo',
                name: 'Как установить и настроить SpeechShield',
                description: 'Установка, виртуальный микрофон, связь с OBS и включение защиты.',
                image: `${SITE}/guide/zashchita.webp`,
                tool: ['SpeechShield', 'OBS Studio', 'VB-CABLE'].map((name) => ({'@type': 'HowToTool', name})),
                step: [
                    ['install', 'Установить программу', 'Скачайте установщик с сайта и запустите его.'],
                    ['cable', 'Поставить виртуальный микрофон', 'Установите бесплатный VB-CABLE от имени администратора и перезагрузите компьютер.'],
                    ['obs', 'Включить связь в OBS', 'В OBS откройте «Сервис» → «Настройки сервера WebSocket» и поставьте галочку «Включить сервер WebSocket».'],
                    ['setup', 'Пройти настройку', 'В разделе «Подключение» выберите OBS, микрофон и, если нужно, программы вроде Discord.'],
                    ['start', 'Включить защиту', 'Нажмите «Включить защиту». Программа сама подключит чистый голос, выключит обычный микрофон и сдвинет картинку.'],
                    ['check', 'Проверить перед эфиром', 'Запишите полминуты в OBS и послушайте: слова должны быть закрыты.'],
                ].map(([id, name, text]) => ({'@type': 'HowToStep', name, text, url: `${SITE}/instrukciya#${id}`})),
            },
            faq(GUIDE_FAQ),
            crumbs('Инструкция', '/instrukciya'),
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
    '/mikrofon-obs': {
        title: 'Как настроить микрофон в OBS для стрима: звук и фильтры',
        description: 'Настройка микрофона в OBS по шагам: как добавить, сделать громче, убрать шум и эхо, что делать, если не слышно. И как автоматически запикивать мат на стриме.',
        type: 'article',
        schemas: [
            {
                '@context': 'https://schema.org', '@type': 'Article',
                headline: 'Как настроить микрофон в OBS для стрима: звук и фильтры',
                image: `${SITE}/og/speechshield.jpg`,
                author: {'@type': 'Organization', name: 'SpeechShield', url: SITE},
                publisher: {'@type': 'Organization', name: 'SpeechShield', logo: {'@type': 'ImageObject', url: `${SITE}/siteLogo.svg`}},
                datePublished: '2027-01-02', dateModified: '2027-01-02',
                mainEntityOfPage: `${SITE}/mikrofon-obs`,
            },
            faq(MIC_FAQ),
            crumbs('Микрофон в OBS', '/mikrofon-obs'),
        ],
    },
    '/zvuk-cenzury': {
        title: 'Звук цензуры: скачать и слушать бип для запикивания мата',
        description: '20 звуков цензуры для мата: бип, кря, дельфин, мяу. Слушайте онлайн и скачивайте в MP3 и WAV бесплатно, без авторских прав. Для монтажа и стримов.',
        type: 'article',
        schemas: [
            {
                '@context': 'https://schema.org', '@type': 'Article',
                headline: 'Звук цензуры: скачать и слушать бип для запикивания мата',
                image: `${SITE}/og/speechshield.jpg`,
                author: {'@type': 'Organization', name: 'SpeechShield', url: SITE},
                publisher: {'@type': 'Organization', name: 'SpeechShield', logo: {'@type': 'ImageObject', url: `${SITE}/siteLogo.svg`}},
                datePublished: '2027-01-02', dateModified: '2027-01-02',
                mainEntityOfPage: `${SITE}/zvuk-cenzury`,
            },
            faq(SOUND_FAQ),
            crumbs('Звук цензуры', '/zvuk-cenzury'),
        ],
    },
    '/oferta': {title: 'Публичная оферта | SpeechShield', description: 'Условия использования и оплаты SpeechShield.'},
    '/privacy': {title: 'Политика конфиденциальности | SpeechShield', description: 'Какие данные обрабатывает SpeechShield и как их защищает.'},
    '/soglasie': {title: 'Согласие на обработку персональных данных | SpeechShield', description: 'Какие данные вы разрешаете обрабатывать SpeechShield, зачем и как отозвать согласие.', noindex: true},
};

/** Оплата и несуществующие адреса: в поиске не нужны */
export const HIDDEN: PageSeo = {title: 'SpeechShield', description: 'Защита стрима от запреток.', noindex: true};
