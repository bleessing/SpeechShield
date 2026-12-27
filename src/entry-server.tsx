import {StrictMode} from 'react';
import {prerender} from 'react-dom/static';
import {StaticRouter} from 'react-router-dom';
import App from './App.tsx';
import {headHtml} from './seo/head.ts';
import {HIDDEN, PAGES} from './seo/pages.ts';

export const paths = Object.keys(PAGES);

export const head = (path: string) => {
    const page = PAGES[path] ?? HIDDEN;
    return `<title>${page.title}</title>\n    ${headHtml(path, page)}`;
};

export const render = async (path: string) => {
    const {prelude} = await prerender(
        <StrictMode><StaticRouter location={path}><App/></StaticRouter></StrictMode>,
        // Иначе React прячет длинные страницы до запуска скриптов
        {progressiveChunkSize: Infinity, onError: (e) => { throw e; }},
    );
    return new Response(prelude).text();
};
