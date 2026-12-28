import {useEffect} from 'react';
import {HIDDEN, PAGES} from './pages.ts';
import {headHtml} from './head.ts';
import {sendPageView} from '../utils/metrika.ts';

/** При переходах внутри сайта меняет заголовок и мета-теги на теги новой страницы. */
export const useSeo = (path: string) => {
    useEffect(() => {
        const page = PAGES[path] ?? HIDDEN;
        document.title = page.title;
        document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
        document.head.insertAdjacentHTML('beforeend', headHtml(path, page));
        sendPageView();
    }, [path]);
};
