import {useEffect, useSyncExternalStore} from 'react';
import {Link} from 'react-router-dom';
import {cookieChoice, onCookieChoice, setCookieChoice, startCounters} from '../../utils/metrika.ts';
import styles from './Cookie.module.css';

const Cookie = () => {
    const choice = useSyncExternalStore(onCookieChoice, cookieChoice, () => 'no' as const);
    useEffect(startCounters, []);
    if (choice !== 'ask') return null;
    return (
        <section className={styles.bar} aria-label="Выбор cookie">
            <p>
                Можно включить статистику посещений? Это cookie Яндекс Метрики и Top.Mail.Ru. Без них сайт
                работает так же. <Link to="/soglasie#statistika">Подробнее</Link>
            </p>
            <div className={styles.buttons}>
                <button onClick={() => setCookieChoice('yes')}>Разрешить</button>
                <button onClick={() => setCookieChoice('no')}>Отказаться</button>
            </div>
        </section>
    );
};

export default Cookie;
