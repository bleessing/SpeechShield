declare global {
    interface Window {
        ym?: ((id: number, method: string, ...args: unknown[]) => void) & { a?: unknown[]; l?: number };
        _tmr?: object[];
    }
}

/** Редакция текстов /soglasie: сервер хранит её вместе с заявкой и платежом. */
export const CONSENT_VERSION = '2027-01-02';

export const YM_ID = 102179873;

export const sendGoal = (target: string) => {
    if (window.ym) window.ym(YM_ID, 'reachGoal', target);
};

// Первый просмотр счётчик отправляет сам, а переходы внутри сайта не видит
let lastUrl = typeof window === 'undefined' ? '' : window.location.href;

export const sendPageView = () => {
    const url = window.location.href;
    if (url === lastUrl) return;
    if (window.ym) window.ym(YM_ID, 'hit', url, {title: document.title, referer: lastUrl});
    lastUrl = url;
};

const KEY = 'cookie_choice';
const CHANGED = 'cookie-choice';
export type CookieChoice = 'yes' | 'no' | 'ask';

export const cookieChoice = (): CookieChoice => {
    try {
        const saved = localStorage.getItem(KEY)?.split('|')[0];
        return saved === 'yes' || saved === 'no' ? saved : 'ask';
    } catch {
        return 'no';
    }
};

export const onCookieChoice = (listener: () => void) => {
    window.addEventListener(CHANGED, listener);
    return () => window.removeEventListener(CHANGED, listener);
};

const addScript = (src: string) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
};

/** Счётчики включаются только после согласия посетителя. */
export const startCounters = () => {
    if (window.ym || cookieChoice() !== 'yes') return;
    const queue: NonNullable<Window['ym']> = (...args) => { (queue.a ??= []).push(args); };
    queue.l = Date.now();
    window.ym = queue;
    addScript('https://mc.yandex.ru/metrika/tag.js');
    queue(YM_ID, 'init', {clickmap: true, referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true});
    window._tmr = [{id: '3757627', type: 'pageView', start: Date.now()}];
    addScript('https://top-fwz1.mail.ru/js/code.js');
};

export const setCookieChoice = (choice: 'yes' | 'no') => {
    localStorage.setItem(KEY, `${choice}|${new Date().toISOString()}`);
    if (choice === 'yes') startCounters();
    else {
        document.cookie.split('; ').map((c) => c.split('=')[0]).filter((name) => /^(_ym|tmr_)/.test(name)).forEach((name) => {
            for (const domain of ['', `; domain=.${location.hostname}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
        });
        if (window.ym) return location.reload();   // уже запущенный счётчик иначе не остановить
    }
    window.dispatchEvent(new Event(CHANGED));
};

export const askCookiesAgain = () => {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(CHANGED));
};
