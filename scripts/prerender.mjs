/** После сборки кладёт рядом с приложением готовые страницы: поиск видит текст без скриптов. */
import fs from 'node:fs';
import {head, paths, render} from '../dist-ssr/entry-server.js';

const FILES = {'/': 'src/pages/home/Home.tsx', '/zapretki-tvicha': 'src/pages/zapretki-tvicha/ZapretkiTvicha.tsx', '/instrukciya': 'src/pages/instrukciya/Instrukciya.tsx', '/mikrofon-obs': 'src/pages/mikrofon-obs/MikrofonObs.tsx', '/zvuk-cenzury': 'src/pages/zvuk-cenzury/ZvukCenzury.tsx', '/oferta': 'src/pages/oferta/Oferta.tsx', '/privacy': 'src/pages/privacy/Privacy.tsx', '/soglasie': 'src/pages/soglasie/Soglasie.tsx'};
const manifest = JSON.parse(fs.readFileSync('dist/.vite/manifest.json', 'utf8'));
const template = fs.readFileSync('dist/index.html', 'utf8');

/** Стили страницы лежат в отдельном файле: без ссылки текст сначала мелькнул бы неоформленным. */
const styles = (path) => {
    const seen = new Set(), css = new Set();
    const walk = (key) => {
        if (seen.has(key) || !manifest[key]) return;
        seen.add(key);
        (manifest[key].css ?? []).forEach((f) => css.add(f));
        (manifest[key].imports ?? []).forEach(walk);
    };
    walk(FILES[path]);
    return [...css].filter((f) => !template.includes(f)).map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`).join('\n    ');
};

const page = (path, html) => template
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => [head(path), styles(path)].filter(Boolean).join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

fs.writeFileSync('dist/spa.html', page('/404', ''));   // оплата и несуществующие адреса
for (const path of paths) {
    const html = await render(path);
    if (html.length < 2000 || !html.includes('<h1')) throw new Error(`Страница ${path} собралась пустой`);
    fs.writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, page(path, html));
    console.log(path, `${Math.round(html.length / 1024)} КБ`);
}
fs.rmSync('dist/.vite', {recursive: true});
