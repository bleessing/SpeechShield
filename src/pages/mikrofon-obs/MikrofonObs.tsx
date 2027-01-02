import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import Footer from '../../components/footer/Footer.tsx';
import Cta from '../../components/cta/Cta.tsx';
import {useScrollGoals} from '../../hooks/useScrollGoals.ts';
import {useSeo} from '../../seo/useSeo.ts';
import {sendGoal} from '../../utils/metrika.ts';
import styles from '../instrukciya/Instrukciya.module.css';
import {MIC_FAQ} from './faq.ts';

const CONTENTS = [
    ['add', 'Как добавить микрофон'],
    ['level', 'Какую громкость поставить'],
    ['filters', 'Фильтры: шум, громкость, хрип'],
    ['check', 'Проверка перед эфиром'],
    ['problems', 'Не слышно, эхо, тихо'],
    ['mat', 'Чтобы мат запикивало само'],
    ['faq', 'Частые вопросы'],
];

const Steps = ({items}: { items: [string, ReactNode][] }) => (
    <ol className={styles.steps}>
        {items.map(([title, text], i) => (
            <li className={styles.step} key={title}>
                <div className={styles.step_number} aria-hidden="true">{i + 1}</div>
                <div className={styles.step_body}><strong>{title}</strong><p>{text}</p></div>
            </li>
        ))}
    </ol>
);

const LEVELS = [
    ['Слишком тихо', 25, 'полоска остаётся в зелёной зоне, ниже −20 дБ'],
    ['Хорошо', 75, 'обычная речь в жёлтой зоне, от −20 до −9 дБ'],
    ['Слишком громко', 97, 'речь всё время в красной зоне, голос хрипит'],
] as const;

const Mixer = () => (
    <figure className={styles.shot}>
        <div className={styles.obs} role="img"
             aria-label="Схема микшера OBS: тихий голос в зелёной зоне, хороший в жёлтой, слишком громкий в красной">
            <div className={styles.obs_title}>Микшер звука</div>
            {LEVELS.map(([name, level, note]) => (
                <div className={styles.obs_channel} key={name}>
                    <span>{name}</span>
                    <div className={styles.obs_level} style={{
                        background: `linear-gradient(90deg, transparent ${level}%, #3b3d49 ${level}%), linear-gradient(90deg, #36b36a 0 67%, #e0b93c 67% 85%, #e05252 85%)`,
                    }}/>
                    <small>{note}</small>
                </div>
            ))}
        </div>
        <figcaption>Схема микшера OBS. Вскрики могут заходить в красное, обычная речь не должна.</figcaption>
    </figure>
);

const FILTERS = [
    ['1. Шумоподавление (Noise Suppression)', 'Гул компьютера, вентилятор', 'Способ RNNoise. Тормозит слабый компьютер: выберите Speex'],
    ['2. Пропускной уровень шума', 'Клавиатура и дыхание, пока вы молчите', 'Закрытие −32 дБ, открытие −26 дБ. Съедает начало слов: опустите оба'],
    ['3. Усиление (Gain)', 'Тихий голос', 'Прибавляйте по 3 дБ. Не тихо: пропустите'],
    ['4. Компрессор (Compressor)', 'То шёпот, то крик', 'Степень сжатия 3:1, порог −18 дБ'],
    ['5. Ограничитель (Limiter)', 'Хрип, когда кричите', 'Порог −6 дБ. Всегда последний'],
];

const MikrofonObs = () => {
    useSeo('/mikrofon-obs');
    useScrollGoals('mikrofon');

    return (
        <div className={styles.page}>
            <Header/>
            <article className={styles.article}>
                <nav aria-label="breadcrumb" className={styles.breadcrumbs}>
                    <Link to="/">Главная</Link>
                    <span className={styles.breadcrumb_sep}>/</span>
                    <span>Микрофон в OBS</span>
                </nav>

                <h1 className={styles.h1}>Как настроить микрофон в&nbsp;OBS для&nbsp;стрима</h1>
                <p className={styles.lead}>
                    Коротко: выберите микрофон в&nbsp;«Настройки» → «Аудио», выставьте громкость так, чтобы речь была
                    в&nbsp;жёлтой зоне, добавьте шумоподавление и&nbsp;ограничитель. Ниже всё по&nbsp;шагам.
                </p>
                <div className={styles.meta}>
                    <span>Обновлено <time dateTime="2027-01-02">2 января 2027</time></span>
                    <span>Названия кнопок из&nbsp;русской OBS&nbsp;31</span>
                </div>

                <nav className={styles.toc} aria-label="Содержание">
                    <p className={styles.toc_title}>Что внутри</p>
                    <ul className={styles.toc_list}>
                        {CONTENTS.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
                    </ul>
                </nav>

                <section id="add">
                    <h2 className={styles.h2}>Как добавить микрофон в&nbsp;OBS</h2>
                    <Steps items={[
                        ['Проверьте микрофон в Windows', '«Параметры» → «Система» → «Звук» → «Ввод». Скажите что-нибудь: полоска должна двигаться.'],
                        ['Откройте в OBS «Настройки» → «Аудио»', 'Найдите «Общие устройства аудио».'],
                        ['Выберите свой микрофон', 'В строке «Микрофон/дополнительный звук» поставьте его по названию, а не «По умолчанию»: иначе после подключения наушников OBS может взять другой.'],
                        ['Нажмите OK и посмотрите на «Микшер звука»', 'Полоска микрофона двигается, когда вы говорите? Готово.'],
                    ]}/>
                    <div className={styles.warning}>
                        <strong>Не добавляйте микрофон второй раз</strong> через «Источники» → «Захват входного аудиопотока».
                        Два одинаковых микрофона дают эхо.
                    </div>
                </section>

                <section id="level">
                    <h2 className={styles.h2}>Какую громкость поставить</h2>
                    <p>
                        Говорите так, как говорите на&nbsp;стриме, и&nbsp;смотрите на&nbsp;цвет. Сначала крутите громкость
                        на&nbsp;самом микрофоне, потом в&nbsp;Windows и&nbsp;только затем в&nbsp;OBS.
                    </p>
                    <Mixer/>
                </section>

                <section id="filters">
                    <h2 className={styles.h2}>Фильтры для микрофона в&nbsp;OBS</h2>
                    <p>
                        Откройте меню у&nbsp;микрофона в&nbsp;«Микшере звука» и&nbsp;выберите «Фильтры». Добавляйте
                        сверху вниз в&nbsp;этом порядке. Все пять не&nbsp;обязательны: чаще всего хватает первого и&nbsp;последнего.
                    </p>
                    <div className={styles.table_wrap}>
                        <table className={styles.table}>
                            <thead><tr><th>Фильтр</th><th>Что убирает</th><th>С чего начать</th></tr></thead>
                            <tbody>{FILTERS.map(([name, why, how]) => <tr key={name}><td><strong>{name}</strong></td><td>{why}</td><td>{how}</td></tr>)}</tbody>
                        </table>
                    </div>
                    <p>Это начальные значения. Голоса и&nbsp;комнаты разные, поэтому после каждого фильтра слушайте запись.</p>
                </section>

                <section id="check">
                    <h2 className={styles.h2}>Проверка перед эфиром</h2>
                    <Steps items={[
                        ['Нажмите «Начать запись»', 'Запись никто не увидит, в эфир она не идёт.'],
                        ['Полминуты поговорите с включённой игрой', 'Скажите обычную фразу, крикните, помолчите и постучите по клавиатуре.'],
                        ['Послушайте в наушниках', 'Голос громче игры, не хрипит, в паузах тихо? Можно в эфир.'],
                    ]}/>
                </section>

                <section id="problems">
                    <h2 className={styles.h2}>Микрофон в&nbsp;OBS не&nbsp;работает: что проверить</h2>
                    <div className={styles.table_wrap}>
                        <table className={styles.table}>
                            <thead><tr><th>Что не так</th><th>Что сделать</th></tr></thead>
                            <tbody>
                                <tr><td><strong>Полоска не двигается</strong></td><td>Выбрать микрофон в&nbsp;«Настройки» → «Аудио». Проверить кнопку выключения на&nbsp;микрофоне и&nbsp;доступ к&nbsp;нему в&nbsp;конфиденциальности Windows.</td></tr>
                                <tr><td><strong>OBS не видит микрофон</strong></td><td>Переподключить его в&nbsp;другой USB-порт и&nbsp;перезапустить OBS.</td></tr>
                                <tr><td><strong>Эхо</strong></td><td>Убрать второй такой&nbsp;же микрофон из&nbsp;сцены. Надеть наушники вместо колонок.</td></tr>
                                <tr><td><strong>Тихо</strong></td><td>Прибавить на&nbsp;микрофоне и&nbsp;в&nbsp;Windows, потом добавить «Усиление».</td></tr>
                                <tr><td><strong>Голос в&nbsp;одном ухе</strong></td><td>«Редактирование» → «Расширенные свойства звука» → «Моно».</td></tr>
                                <tr><td><strong>Голос не совпадает с камерой</strong></td><td>Там&nbsp;же изменить «Смещение синхронизации» у&nbsp;микрофона.</td></tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="mat">
                    <h2 className={styles.h2}>Как сделать, чтобы мат и&nbsp;запретки запикивало на&nbsp;стриме</h2>
                    <p>
                        Фильтры OBS чистят шум, но&nbsp;слов не&nbsp;понимают. За&nbsp;слово в&nbsp;эфире могут
                        и&nbsp;забанить: вот <Link className={styles.inline_link} to="/zapretki-tvicha">список запреток Твича</Link>.
                    </p>
                    <p>
                        Для этого мы&nbsp;сделали SpeechShield. Он&nbsp;слушает микрофон на&nbsp;вашем компьютере,
                        узнаёт мат и&nbsp;запретки и&nbsp;ставит вместо них бип, тишину или смешной звук.
                    </p>
                    <ul className={styles.list}>
                        <li><strong>Сам подключается к&nbsp;OBS</strong> и&nbsp;сдвигает картинку вместе с&nbsp;голосом.</li>
                        <li><strong>Эфир отстаёт примерно на&nbsp;3&nbsp;секунды.</strong> Вы&nbsp;играете без задержки.</li>
                        <li><strong>Ловит не&nbsp;всё.</strong> Как любое распознавание речи, программа иногда ошибается.</li>
                    </ul>
                    <div className={styles.note}>
                        <strong>Уже настроили фильтры?</strong> SpeechShield добавит в&nbsp;OBS свой источник голоса
                        без них. Нажмите на&nbsp;старый микрофон в&nbsp;микшере правой кнопкой → «Скопировать фильтры»,
                        затем на&nbsp;«SpeechShield (голос)» → «Вставить фильтры». Это нужно один раз.
                    </div>
                    <p>Как всё поставить, показано в&nbsp;<Link className={styles.inline_link} to="/instrukciya">инструкции с&nbsp;картинками</Link>.</p>
                </section>

                <section id="faq">
                    <h2 className={styles.h2}>Частые вопросы</h2>
                    {MIC_FAQ.map((x) => (
                        <details key={x.q} className={styles.faq_item} onToggle={(e) => e.currentTarget.open && sendGoal('mikrofon_faq_opened')}>
                            <summary className={styles.faq_question}>{x.q}</summary>
                            <p className={styles.faq_answer}>{x.a}</p>
                        </details>
                    ))}
                </section>

                <Cta page="mikrofon" title="Микрофон готов. Защитите эфир" text="SpeechShield закроет мат и запретки до того, как их услышат зрители."/>
            </article>
            <Footer/>
        </div>
    );
};

export default MikrofonObs;
