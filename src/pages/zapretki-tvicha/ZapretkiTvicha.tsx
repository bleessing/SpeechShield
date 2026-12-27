import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import Footer from '../../components/footer/Footer.tsx';
import {useSeo} from '../../seo/useSeo.ts';
import {sendGoal} from '../../utils/metrika.ts';
import {CASES, FAQ, SPORNYE} from './faq.ts';
import {type Level, LEVELS, WORDS} from './words.ts';
import WordChecker from './WordChecker.tsx';
import styles from './ZapretkiTvicha.module.css';

const handleDownload = () => {
    sendGoal('zapretki_cta_download');
    const link = document.createElement('a');
    link.href = 'https://api.speechshield.ru/downloads/file';
    link.download = '';
    link.click();
};

const groups = (level: Level) => {
    const words = WORDS.filter((w) => w.level === level);
    return [...new Set(words.map((w) => w.group))].map((name) => ({name, words: words.filter((w) => w.group === name)}));
};

const Source = ({href, children}: { href: string; children: string }) =>
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

const RULES = 'https://safety.twitch.tv/s/article/Community-Guidelines?language=en_US';
const ENFORCEMENTS = 'https://help.twitch.tv/s/article/about-account-suspensions-dmca-suspensions-and-chat-bans?language=en_US';

const Download = ({text}: { text: string }) => (
    <section className={styles.cta_section}>
        <p>{text}</p>
        <button className={styles.cta_button} onClick={handleDownload}>Скачать SpeechShield бесплатно</button>
        <p className={styles.cta_sub}>Windows 10 и 11, 20 часов в месяц бесплатно</p>
    </section>
);

const ZapretkiTvicha = () => {
    useSeo('/zapretki-tvicha');

    useEffect(() => {
        let sent50 = false, sent100 = false;
        const handleScroll = () => {
            const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            if (scrolled >= 0.5 && !sent50) {
                sent50 = true;
                sendGoal('zapretki_scroll_50');
            }
            if (scrolled >= 0.95 && !sent100) {
                sent100 = true;
                sendGoal('zapretki_scroll_100');
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={styles.page}>
            <Header/>
            <article className={styles.article}>
                <nav aria-label="breadcrumb" className={styles.breadcrumbs}>
                    <Link to="/">Главная</Link>
                    <span className={styles.breadcrumb_sep}>/</span>
                    <span>Запретки Твича</span>
                </nav>

                <h1 className={styles.h1}>Запретки Твича 2026: список банвордов и&nbsp;проверка слова</h1>
                <p className={styles.lead}>
                    Запретка, или банворд,&nbsp;&mdash; это слово, за&nbsp;которое на&nbsp;Twitch могут забанить.
                    Проверьте своё слово или посмотрите список ниже.
                </p>
                <div className={styles.meta}>
                    <span>Обновлено <time dateTime="2026-12-27">27 декабря 2026</time></span>
                </div>

                <WordChecker/>

                <section id="list">
                    <h2 className={styles.h2}>Какие слова запрещены на&nbsp;Твиче: список</h2>
                    <p>
                        <strong>Список запрещённых слов у&nbsp;Twitch есть, но&nbsp;он закрытый:</strong> его
                        не&nbsp;публикуют, чтобы не&nbsp;обходили. Открыто известно правило: нельзя унижать людей
                        по&nbsp;расе, национальности, религии, ориентации, полу, инвалидности и&nbsp;другим
                        признакам, <strong>даже в&nbsp;шутку</strong> (<Source href={RULES}>правила Twitch</Source>).
                        Ниже&nbsp;&mdash; наша оценка русских слов по&nbsp;этим правилам. Самые грубые скрыли звёздочками.
                    </p>
                    {(Object.keys(LEVELS) as Level[]).map((level) => (
                        <div key={level} className={styles.level} data-level={level}>
                            <h3 className={styles.h3}>{LEVELS[level].title}</h3>
                            <p>{LEVELS[level].text}</p>
                            {groups(level).map((group) => (
                                <div key={group.name} className={styles.group}>
                                    <h4>{group.name}</h4>
                                    <ul className={styles.word_list}>
                                        {group.words.map((w) => <li key={w.show}>{w.show}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    ))}
                </section>

                <Download text="Знать список мало: в эфире слово вылетает раньше, чем успеваешь подумать. SpeechShield слушает микрофон и глушит запретки до того, как их услышат зрители."/>

                <section id="spornye">
                    <h2 className={styles.h2}>Спорные слова: запретка или нет</h2>
                    {SPORNYE.map((x) => (
                        <div key={x.q}>
                            <h3 className={styles.h3}>{x.q}</h3>
                            <p>{x.a}</p>
                        </div>
                    ))}
                    <p className={styles.source}>
                        Пояснение Twitch о&nbsp;«симпе»: <Source href="https://kotaku.com/streamers-flabbergasted-after-twitch-partially-bans-the-1845904250">Kotaku, декабрь 2020</Source>.
                        С&nbsp;тех пор правила могли измениться.
                    </p>
                </section>

                <section id="cases">
                    <h2 className={styles.h2}>За&nbsp;что банили русскоязычных стримеров</h2>
                    <p>
                        Мы&nbsp;нашли пять случаев в&nbsp;новостях. Там, где слово известно, это <strong>слово на&nbsp;букву&nbsp;П</strong> или
                        то, что на&nbsp;него похоже.
                    </p>
                    <ul className={styles.cases}>
                        {CASES.map((c) => (
                            <li key={c.who}>
                                <strong>{c.who}</strong>, {c.when}. Бан: {c.term}.
                                <p>{c.what} <Source href={c.url}>{c.source}</Source></p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="ban">
                    <h2 className={styles.h2}>На&nbsp;сколько банят за&nbsp;запретку</h2>
                    <ul className={styles.plain_list}>
                        <li><strong>От&nbsp;24&nbsp;часов до&nbsp;30&nbsp;дней</strong>&nbsp;&mdash; временная блокировка. За&nbsp;повтор такого&nbsp;же нарушения срок растёт.</li>
                        <li><strong>Бессрочно</strong>&nbsp;&mdash; за&nbsp;самые тяжёлые нарушения сразу или когда блокировок накопилось много.</li>
                        <li><strong>Предупреждение</strong>&nbsp;&mdash; за&nbsp;некоторые нарушения. За&nbsp;повтор уже могут заблокировать.</li>
                    </ul>
                    <p>
                        За&nbsp;язык ненависти закрывают сразу и&nbsp;стримы, и&nbsp;чужие чаты. Смотреть трансляции
                        при этом можно. Нарушение остаётся на&nbsp;аккаунте и&nbsp;после бана: лёгкое&nbsp;&mdash;
                        90&nbsp;дней, тяжёлое&nbsp;&mdash; год или два (<Source href={ENFORCEMENTS}>справка Twitch</Source>).
                    </p>
                </section>

                <section id="appeal">
                    <h2 className={styles.h2}>Забанили за&nbsp;запретку: что делать</h2>
                    <ol className={styles.plain_list}>
                        <li>Откройте <Source href="https://appeals.twitch.tv">appeals.twitch.tv</Source>: там видны причина и&nbsp;срок.</li>
                        <li>Найдите этот момент в&nbsp;записи. Если модераторам послышалось, напишите точную фразу и&nbsp;время.</li>
                        <li>Подайте апелляцию. На&nbsp;временный бан даётся <strong>одна попытка</strong>, срок&nbsp;&mdash; до&nbsp;6&nbsp;месяцев.</li>
                        <li>Бан бессрочный и&nbsp;за&nbsp;дело? Через 6&nbsp;месяцев можно попросить о&nbsp;разблокировке. Нужно признать нарушение.</li>
                        <li>Не&nbsp;стримьте с&nbsp;другого аккаунта: за&nbsp;обход бана накажут ещё раз.</li>
                    </ol>
                    <p>Условия описаны в&nbsp;<Source href={ENFORCEMENTS}>справке Twitch</Source>.</p>
                </section>

                <section id="protect">
                    <h2 className={styles.h2}>Как не&nbsp;сказать запретку в&nbsp;эфире</h2>
                    <ul className={styles.plain_list}>
                        <li><strong>Настройте AutoMod.</strong> Он&nbsp;проверяет чат, но&nbsp;не&nbsp;вашу речь.</li>
                        <li><strong>Отфильтруйте донаты.</strong> Добавьте запретки в&nbsp;чёрный список сервиса донатов, иначе робот прочитает их&nbsp;вслух.</li>
                        <li><strong>Предупредите гостей.</strong> За&nbsp;то, что звучит на&nbsp;вашем канале, отвечаете вы.</li>
                        <li><strong>Поставьте фильтр речи.</strong> SpeechShield распознаёт слова с&nbsp;микрофона и&nbsp;глушит запретки. Для этого эфир отстаёт примерно на&nbsp;3&nbsp;секунды. Как и&nbsp;любое распознавание речи, программа иногда ошибается, поэтому стопроцентной защиты не&nbsp;обещаем.</li>
                        <li><strong>Сохраняйте записи стримов.</strong> Если слово послышалось модераторам, запись поможет в&nbsp;апелляции.</li>
                    </ul>
                    <p>Как всё подключить, показано в&nbsp;<Link to="/instrukciya">инструкции</Link>.</p>
                </section>

                <section id="faq">
                    <h2 className={styles.h2}>Частые вопросы</h2>
                    {FAQ.map((x) => (
                        <details key={x.q} className={styles.faq_item} onToggle={(e) => e.currentTarget.open && sendGoal('zapretki_faq_opened')}>
                            <summary className={styles.faq_question}>{x.q}</summary>
                            <p className={styles.faq_answer}>{x.a}</p>
                        </details>
                    ))}
                </section>

                <Download text="Поставьте защиту до следующего стрима."/>
            </article>
            <Footer/>
        </div>
    );
};

export default ZapretkiTvicha;
