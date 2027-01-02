import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import Footer from '../../components/footer/Footer.tsx';
import Cta from '../../components/cta/Cta.tsx';
import {useScrollGoals} from '../../hooks/useScrollGoals.ts';
import {useSeo} from '../../seo/useSeo.ts';
import {sendGoal} from '../../utils/metrika.ts';
import styles from '../instrukciya/Instrukciya.module.css';
import own from './Zvuki.module.css';
import {SOUND_FAQ, SOUNDS} from './sounds.ts';

const Player = () => {
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState('');
    useEffect(() => () => audio.current?.pause(), []);

    const toggle = (file: string) => {
        audio.current?.pause();
        if (playing === file) return setPlaying('');
        const el = new Audio(`/zvuki/${file}.mp3`);
        const done = () => audio.current === el && setPlaying('');
        el.onended = done;
        audio.current = el;
        setPlaying(file);
        sendGoal('zvuki_play');
        el.play().catch(done);
    };

    return (
        <ul className={own.grid}>
            {SOUNDS.map(({file, name, note}) => (
                <li key={file} className={own.card} data-playing={playing === file}>
                    <button className={own.play} onClick={() => toggle(file)} aria-label={`${playing === file ? 'Остановить' : 'Послушать'}: ${name}`}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            {playing === file ? <path d="M6 5h4v14H6zM14 5h4v14h-4z"/> : <path d="M8 5v14l11-7z"/>}
                        </svg>
                    </button>
                    <div><h3>{name}</h3><p>{note}</p></div>
                    <div className={own.files}>
                        {['mp3', 'wav'].map((type) => (
                            <a key={type} href={`/zvuki/${file}.${type}`} download={`${file}.${type}`}
                               aria-label={`Скачать ${name} в ${type.toUpperCase()}`}
                               onClick={() => sendGoal('zvuki_download')}>{type.toUpperCase()}</a>
                        ))}
                    </div>
                </li>
            ))}
        </ul>
    );
};

const Sources = ({ids}: { ids: string[] }) => ids.map((id, i) => (
    <span key={id}>{i > 0 && ', '}<a className={styles.inline_link} href={`https://freesound.org/people/${id}/`} target="_blank" rel="noopener noreferrer">{id.split('/')[0]}</a></span>
));

const ZvukCenzury = () => {
    useSeo('/zvuk-cenzury');
    useScrollGoals('zvuki');

    return (
        <div className={styles.page}>
            <Header/>
            <article className={styles.article}>
                <nav aria-label="breadcrumb" className={styles.breadcrumbs}>
                    <Link to="/">Главная</Link>
                    <span className={styles.breadcrumb_sep}>/</span>
                    <span>Звук цензуры</span>
                </nav>

                <h1 className={styles.h1}>Звук цензуры: скачать и&nbsp;послушать</h1>
                <p className={styles.lead}>
                    {SOUNDS.length} звуков для запикивания мата: бип, кря, дельфин, мяу и&nbsp;другие. MP3 и&nbsp;WAV,
                    бесплатно, без регистрации и&nbsp;авторских прав.
                </p>

                <Player/>

                <section id="stream">
                    <h2 className={styles.h2}>Чтобы мат запикивало само в&nbsp;прямом эфире</h2>
                    <p>
                        В&nbsp;монтаже звук ставят руками, а&nbsp;на&nbsp;стриме так не&nbsp;успеть. SpeechShield слушает микрофон,
                        узнаёт мат и&nbsp;ставит вместо него любой из&nbsp;этих звуков:
                    </p>
                    <ol className={styles.list}>
                        <li>Бип, мяу, кря и&nbsp;пружина уже есть в&nbsp;программе.</li>
                        <li>Другой звук скачайте здесь в&nbsp;<strong>WAV</strong> и&nbsp;выберите «Свой звук» внизу главного экрана.</li>
                    </ol>
                    <p>
                        Работает с&nbsp;OBS на&nbsp;Windows. Эфир отстаёт примерно на&nbsp;3&nbsp;секунды: за&nbsp;это время программа успевает
                        найти слово. Подробнее в&nbsp;<Link className={styles.inline_link} to="/instrukciya#sound">инструкции</Link>.
                    </p>
                </section>

                <section id="video">
                    <h2 className={styles.h2}>Как поставить звук запикивания в&nbsp;видео</h2>
                    <ol className={styles.list}>
                        <li>Скачайте бип и&nbsp;добавьте его в&nbsp;редактор второй звуковой дорожкой.</li>
                        <li>Сдвиньте так, чтобы он&nbsp;начинался чуть раньше слова.</li>
                        <li>Разрежьте дорожку с&nbsp;голосом по&nbsp;краям слова и&nbsp;уберите громкость этого куска в&nbsp;ноль.</li>
                        <li>Сделайте бип тише голоса: зрители в&nbsp;наушниках скажут спасибо.</li>
                    </ol>
                </section>

                <section id="faq">
                    <h2 className={styles.h2}>Частые вопросы</h2>
                    {SOUND_FAQ.map((x) => (
                        <details key={x.q} className={styles.faq_item}>
                            <summary className={styles.faq_question}>{x.q}</summary>
                            <p className={styles.faq_answer}>{x.a}</p>
                        </details>
                    ))}
                    <p>
                        Записи с&nbsp;Freesound, лицензия CC0. Утка: {' '}
                        <Sources ids={['Mikes-MultiMedia/sounds/418509']}/>. Кошки: {' '}
                        <Sources ids={['tuberatanka/sounds/110011', 'lextrack/sounds/333916', 'skymary/sounds/412017', 'Breviceps/sounds/448084']}/>. Бумага: {' '}
                        <Sources ids={['OwlStorm/sounds/151231', 'j1987/sounds/106127', 'keweldog/sounds/181773', 'sgrowe/sounds/342541']}/>.
                    </p>
                </section>

                <Cta page="zvuki" title="Стримите? Пусть пикает само" text="SpeechShield закроет мат и запретки до того, как их услышат зрители."/>
                <p className={styles.after_plans}>
                    Ещё по&nbsp;теме: <Link className={styles.inline_link} to="/zapretki-tvicha">какие слова нельзя говорить на&nbsp;Твиче</Link>{' '}
                    и&nbsp;<Link className={styles.inline_link} to="/mikrofon-obs">как настроить микрофон в&nbsp;OBS</Link>.
                </p>
            </article>
            <Footer/>
        </div>
    );
};

export default ZvukCenzury;
