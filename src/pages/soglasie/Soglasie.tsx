import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import {useSeo} from '../../seo/useSeo.ts';
import styles from '../privacy/Privacy.module.css';

const CONSENTS = [
    {
        id: 'pozhelaniya', num: '01', title: 'Форма пожеланий',
        how: 'Отметка в форме «Поделитесь идеями и пожеланиями» и отправка сообщения.',
        purpose: 'рассмотреть сообщение и ответить на него.',
        data: 'адрес электронной почты, имя пользователя в Telegram (если указано), текст сообщения.',
        who: 'данные третьим лицам не передаются. Сервер предоставляет хостинг-провайдер в России.',
        term: '2 года со дня отправки либо до отзыва согласия.',
    },
    {
        id: 'oplata', num: '02', title: 'Оплата подписки',
        how: 'Отметка на странице оплаты и нажатие кнопки «Оплатить».',
        purpose: 'принять оплату, выдать лицензионный ключ и отправить его на почту.',
        data: 'адрес электронной почты, выбранный тариф и срок, сумма, номер и статус платежа, лицензионный ключ.',
        who: 'платёжному сервису ЮKassa для проведения платежа и почтовому сервису Beget для отправки письма с ключом.',
        term: '5 лет со дня оплаты либо до отзыва согласия. После отзыва остаются только данные, которые закон обязывает хранить для учёта.',
    },
    {
        id: 'statistika', num: '03', title: 'Статистика посещений',
        how: 'Кнопка «Разрешить» в окне выбора cookie. До нажатия счётчики не включаются.',
        purpose: 'понять, какие страницы полезны и откуда приходят посетители.',
        data: 'IP-адрес, файлы cookie, сведения о браузере и устройстве, адреса просмотренных страниц, источник перехода, клики.',
        who: 'сервисам Яндекс Метрика (ООО «ЯНДЕКС») и Top.Mail.Ru (ООО «ВК»).',
        term: 'до отзыва согласия. Отозвать его можно сразу: «Настройки cookie» внизу главной страницы, затем «Отказаться».',
    },
];

const Soglasie = () => {
    useSeo('/soglasie');
    return (
        <div className={styles.page}>
            <Header/>
            <main className={styles.content}>
                <div className={styles.hero}>
                    <h1 className={styles.title}>Согласие на обработку персональных данных</h1>
                    <p className={styles.subtitle}>Редакция от 2 января 2027 г.</p>
                </div>

                <section className={styles.section}>
                    <p className={styles.sectionText}>
                        Здесь три отдельных согласия. Каждое действует само по себе: вы даёте только то, которое
                        отметили. Согласие получает ООО «СПИЧШИЛДДЕВЕЛОПМЕНТ» (ИНН 6319267810, ОГРН 1256300023913),
                        адрес: 423465, Республика Татарстан, г. Альметьевск, ул. Белоглазова, д. 48, кв. 57.
                    </p>
                    <p className={styles.sectionText}>
                        Давая согласие, вы действуете свободно, своей волей и в своём интересе.
                    </p>
                </section>

                {CONSENTS.map((c) => (
                    <section key={c.id} id={c.id} className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <span className={styles.sectionNumber}>{c.num}</span>
                            <h2 className={styles.sectionTitle}>{c.title}</h2>
                        </div>
                        <ul className={styles.numberedList}>
                            <li className={styles.numberedItem}><strong>Как даётся:</strong> {c.how}</li>
                            <li className={styles.numberedItem}><strong>Цель:</strong> {c.purpose}</li>
                            <li className={styles.numberedItem}><strong>Какие данные:</strong> {c.data}</li>
                            <li className={styles.numberedItem}><strong>Кому передаются:</strong> {c.who}</li>
                            <li className={styles.numberedItem}><strong>Срок:</strong> {c.term}</li>
                        </ul>
                    </section>
                ))}

                <section id="otzyv" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>04</span>
                        <h2 className={styles.sectionTitle}>Что делаем с данными и как отозвать согласие</h2>
                    </div>
                    <p className={styles.sectionText}>
                        Действия: сбор, запись, систематизация, накопление, хранение, уточнение, извлечение,
                        использование, передача указанным выше получателям, блокирование, удаление, уничтожение.
                        Обработка автоматизированная, базы данных находятся в России.
                    </p>
                    <p className={styles.sectionText}>
                        Отозвать согласие можно письмом на support@speechshield.ru с темой «Персональные данные».
                        Мы прекратим обработку и удалим данные не позднее 30 дней. Подробнее:{' '}
                        <Link to="/privacy" className={styles.tocLink} style={{display: 'inline'}}>политика конфиденциальности</Link>.
                    </p>
                </section>
            </main>
            <footer className={styles.footer}>© 2027 SpeechShield. Все права защищены.</footer>
        </div>
    );
};

export default Soglasie;
