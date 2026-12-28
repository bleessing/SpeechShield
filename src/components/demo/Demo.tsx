import {useEffect, useRef, useState} from 'react';
import {sendGoal} from '../../utils/metrika.ts';
import {AFTER, BEFORE, WORD} from './demoData.ts';
import styles from './Demo.module.css';

const TRACKS = [
    {id: 'before', title: 'Без защиты', src: '/audio/do.mp3', bars: BEFORE, word: 'придурок'},
    {id: 'after', title: 'С SpeechShield', src: '/audio/posle.mp3', bars: AFTER, word: 'мяу'},
] as const;

type Id = typeof TRACKS[number]['id'];

const Demo = () => {
    const audio = useRef<Partial<Record<Id, HTMLAudioElement | null>>>({});
    const [playing, setPlaying] = useState<Id | null>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!playing) return;
        let frame = 0;
        const tick = () => {
            const el = audio.current[playing];
            if (el?.duration) setProgress(el.currentTime / el.duration);
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [playing]);

    const stop = () => {
        setPlaying(null);
        setProgress(0);
    };

    const toggle = (id: Id) => {
        Object.values(audio.current).forEach((el) => el?.pause());
        if (playing === id) return stop();
        const el = audio.current[id];
        if (!el) return;
        el.currentTime = 0;
        setProgress(0);
        setPlaying(id);
        sendGoal(`demo_${id}`);
        el.play().catch(stop);
    };

    return (
        <section className={styles.container} id="demo">
            <h2 className={styles.title}>Послушайте, что услышат <strong>зрители</strong></h2>
            <div className={styles.tracks}>
                {TRACKS.map((t) => (
                    <div key={t.id} className={styles.track} data-variant={t.id}>
                        <h3 className={styles.track_title}>{t.title}</h3>
                        <p className={styles.phrase}>«Куда ты полез, <mark className={styles.word}>{t.word}</mark>! Я же только вылечился!»</p>
                        <div className={styles.player}>
                            <button className={styles.play} onClick={() => toggle(t.id)}
                                    aria-label={`${playing === t.id ? 'Остановить' : 'Послушать'}: ${t.title}`}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    {playing === t.id ? <path d="M6 5h4v14H6zM14 5h4v14h-4z"/> : <path d="M8 5v14l11-7z"/>}
                                </svg>
                            </button>
                            <div className={styles.wave} aria-hidden="true">
                                {t.bars.map((h, i) => {
                                    const at = (i + 0.5) / t.bars.length;
                                    return <span key={i} style={{height: `${Math.min(100, h)}%`}}
                                                 data-word={at > WORD.from && at < WORD.to}
                                                 data-played={playing === t.id && at <= progress}/>;
                                })}
                            </div>
                        </div>
                        <audio ref={(el) => { audio.current[t.id] = el; }} src={t.src} preload="none" onEnded={stop}/>
                    </div>
                ))}
            </div>
            <p className={styles.note}>Фразу озвучил синтезатор, слово нашёл фильтр SpeechShield. Вместо мяу можно поставить тишину или бип.</p>
        </section>
    );
};

export default Demo;
