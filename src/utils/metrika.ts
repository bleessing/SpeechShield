declare global {
    interface Window {
        ym?: (id: number, method: string, ...args: unknown[]) => void;
    }
}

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
