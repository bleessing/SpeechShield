import {useState, useSyncExternalStore} from 'react';
import {sendGoal} from '../../utils/metrika.ts';
import styles from '../../pages/instrukciya/Instrukciya.module.css';

const SITE = 'https://speechshield.ru/';

const never = () => () => {};
const isPhone = () => /Android|iPhone|iPad/i.test(navigator.userAgent);

/** С телефона программу не поставить: даём отправить ссылку себе на компьютер. */
export const SendToPc = ({page}: { page: string }) => {
    const phone = useSyncExternalStore(never, isPhone, () => false);
    const [text, setText] = useState('Отправить ссылку на компьютер');
    if (!phone) return null;

    const send = async () => {
        sendGoal(`${page}_send_to_pc`);
        try {
            if (navigator.share) return await navigator.share({title: 'SpeechShield для Windows', url: SITE});
            await navigator.clipboard.writeText(SITE);
            setText('Ссылка скопирована');
        } catch (e) {
            if ((e as Error).name !== 'AbortError') setText('speechshield.ru');
        }
    };
    return <button className={styles.send_button} onClick={send}>{text}</button>;
};

const Cta = ({page, title, text}: { page: string; title: string; text: string }) => {
    const download = () => {
        sendGoal(`${page}_cta_download`);
        const link = document.createElement('a');
        link.href = 'https://api.speechshield.ru/downloads/file';
        link.download = '';
        link.click();
    };
    return (
        <section className={styles.cta_section}>
            <h2 className={styles.h2}>{title}</h2>
            <p>{text}</p>
            <button className={styles.cta_button_large} onClick={download}>Скачать SpeechShield бесплатно</button>
            <SendToPc page={page}/>
            <p className={styles.cta_sub}>Windows 10 и 11, 20 часов в месяц бесплатно</p>
        </section>
    );
};

export default Cta;
