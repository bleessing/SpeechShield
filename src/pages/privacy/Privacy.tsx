import {useSeo} from '../../seo/useSeo.ts';
import {Link} from 'react-router-dom';
import styles from './Privacy.module.css';

import Header from "../../components/header/Header.tsx";

const sections = [
    {id: 'general', num: '01', title: 'Общие положения'},
    {id: 'terms', num: '02', title: 'Основные понятия'},
    {id: 'categories', num: '03', title: 'Категории обрабатываемых данных'},
    {id: 'purposes', num: '04', title: 'Цели обработки'},
    {id: 'legal', num: '05', title: 'Правовые основания обработки'},
    {id: 'methods', num: '06', title: 'Способы и сроки обработки'},
    {id: 'transfer', num: '07', title: 'Передача данных третьим лицам'},
    {id: 'cookies', num: '08', title: 'Файлы cookie'},
    {id: 'rights', num: '09', title: 'Права субъекта персональных данных'},
    {id: 'security', num: '10', title: 'Меры по защите данных'},
    {id: 'changes', num: '11', title: 'Изменение Политики'},
    {id: 'contacts', num: '12', title: 'Контактная информация'},
];

const Privacy = () => {
    useSeo('/privacy');
    return (
        <div className={styles.page}>
            <Header/>

            <main className={styles.content}>
                <div className={styles.hero}>
                    <h1 className={styles.title}>Политика конфиденциальности</h1>
                    <p className={styles.subtitle}>
                        ООО «СПИЧШИЛДДЕВЕЛОПМЕНТ» — редакция от 2 января 2027 г.
                    </p>
                </div>

                <nav className={styles.toc}>
                    <h2 className={styles.tocTitle}>Оглавление</h2>
                    <ol className={styles.tocList}>
                        {sections.map((s) => (
                            <li key={s.id} className={styles.tocItem}>
                                <a href={`#${s.id}`} className={styles.tocLink}>
                                    <span className={styles.tocNumber}>{s.num}</span>
                                    {s.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                {/* 01. Общие положения */}
                <section id="general" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>01</span>
                        <h2 className={styles.sectionTitle}>Общие положения</h2>
                    </div>
                    <p className={styles.sectionText}>
                        1.1. Настоящая Политика конфиденциальности (далее — «Политика») определяет порядок
                        обработки и защиты персональных данных пользователей (далее — «Субъект»)
                        программного комплекса SpeechShield и сайта speechshield.ru.
                    </p>
                    <p className={styles.sectionText}>
                        1.2. Оператором персональных данных является ООО «СПИЧШИЛДДЕВЕЛОПМЕНТ»
                        (ИНН 6319267810, ОГРН 1256300023913), адрес: 423465, Республика Татарстан,
                        г. Альметьевск, ул. Белоглазова, д. 48, кв. 57 (далее — «Оператор»).
                    </p>
                    <p className={styles.sectionText}>
                        1.3. Настоящая Политика разработана в соответствии с:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            Конституцией Российской Федерации (ст. 23, 24);
                        </li>
                        <li className={styles.numberedItem}>
                            Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных»;
                        </li>
                        <li className={styles.numberedItem}>
                            Федеральным законом от 27.07.2006 № 149-ФЗ «Об информации, информационных
                            технологиях и о защите информации»;
                        </li>
                        <li className={styles.numberedItem}>
                            Постановлением Правительства РФ от 01.11.2012 № 1119 «Об утверждении
                            требований к защите персональных данных при их обработке в информационных
                            системах персональных данных»;
                        </li>
                        <li className={styles.numberedItem}>
                            Приказом ФСТЭК России от 18.02.2013 № 21 «Об утверждении состава и
                            содержания организационных и технических мер по обеспечению безопасности
                            персональных данных».
                        </li>
                    </ol>
                    <div className={styles.highlight}>
                        <p className={styles.sectionText}>
                        1.4. Согласие оформляется отдельно от оферты и настоящей Политики. Тексты согласий:{' '}
                        <Link to="/soglasie">speechshield.ru/soglasie</Link>. Регистрации и личного кабинета на сайте нет.
                    </p>
                    </div>
                    <p className={styles.sectionText}>
                        1.5. Оператор включён в реестр операторов персональных данных Роскомнадзора под номером 63-25-058789.
                    </p>
                </section>

                {/* 02. Основные понятия */}
                <section id="terms" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>02</span>
                        <h2 className={styles.sectionTitle}>Основные понятия</h2>
                    </div>
                    <table className={styles.defTable}>
                        <thead>
                        <tr>
                            <th>Понятие</th>
                            <th>Определение</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr >
                            <td className={styles.defTerm}>Персональные данные</td>
                            <td className={styles.rightTerm}>
                                Любая информация, относящаяся к прямо или косвенно определённому
                                или определяемому физическому лицу (субъекту персональных данных)
                                (ст. 3 ФЗ-152).
                            </td>
                        </tr>
                        <tr>
                            <td className={styles.defTerm}>Обработка</td>
                            <td className={styles.rightTerm}>
                                Любое действие с персональными данными: сбор, запись, систематизация,
                                накопление, хранение, уточнение, извлечение, использование, передача,
                                обезличивание, блокирование, удаление, уничтожение.
                            </td>
                        </tr>
                        <tr>
                            <td className={styles.defTerm}>Оператор</td>
                            <td className={styles.rightTerm}>
                                ООО «СПИЧШИЛДДЕВЕЛОПМЕНТ», самостоятельно организующее и осуществляющее
                                обработку персональных данных.
                            </td>
                        </tr>
                        <tr>
                            <td className={styles.defTerm}>Субъект</td>
                            <td className={styles.rightTerm}>
                                Физическое лицо, персональные данные которого обрабатываются Оператором.
                            </td>
                        </tr>
                        <tr>
                            <td className={styles.defTerm}>Автоматизированная обработка</td>
                            <td className={styles.rightTerm}>
                                Обработка персональных данных с помощью средств вычислительной техники.
                            </td>
                        </tr>
                        <tr>
                            <td className={styles.defTerm}>Обезличивание</td>
                            <td className={styles.rightTerm}>
                                Действия, в результате которых становится невозможным без использования
                                дополнительной информации определить принадлежность данных конкретному
                                Субъекту.
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </section>

                {/* 03. Категории обрабатываемых данных */}
                <section id="categories" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>03</span>
                        <h2 className={styles.sectionTitle}>Категории обрабатываемых данных</h2>
                    </div>
                    <p className={styles.sectionText}>
                        3.1. Оператор обрабатывает только следующие данные:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            <strong>Форма пожеланий:</strong> адрес электронной почты, имя пользователя в Telegram (если указано), текст сообщения;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Оплата:</strong> адрес электронной почты, тариф и срок подписки, сумма, номер и статус платежа, лицензионный ключ;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Приложение SpeechShield:</strong> идентификатор устройства, IP-адрес, версия приложения, сведения об операционной системе, время запуска и остановки защиты, длительность работы, тексты технических ошибок, лицензионный ключ;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Скачивание приложения и посещение сайта:</strong> IP-адрес, сведения о браузере, время запроса;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Обращение в Telegram-бот:</strong> идентификатор и имя пользователя в Telegram, текст обращения;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Статистика посещений</strong> (только после согласия): данные, указанные в разделе 08.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        3.2. Данные банковской карты вводятся на стороне платёжного сервиса ЮKassa. Оператор их не получает.
                    </p>
                    <p className={styles.sectionText}>
                        3.3. Звук с микрофона, речь и её расшифровка на серверы Оператора не передаются: распознавание идёт на компьютере пользователя. Биометрические и специальные категории персональных данных Оператор не обрабатывает.
                    </p>
                </section>

                {/* 04. Цели обработки */}
                <section id="purposes" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>04</span>
                        <h2 className={styles.sectionTitle}>Цели обработки</h2>
                    </div>
                    <p className={styles.sectionText}>
                        4.1. Цели обработки:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            ответить на пожелания и обращения в поддержку;
                        </li>
                        <li className={styles.numberedItem}>
                            принять оплату, выдать и проверить лицензионный ключ;
                        </li>
                        <li className={styles.numberedItem}>
                            учитывать бесплатные часы и не допускать обхода ограничений;
                        </li>
                        <li className={styles.numberedItem}>
                            находить и исправлять ошибки приложения;
                        </li>
                        <li className={styles.numberedItem}>
                            защищать сайт и серверы от атак;
                        </li>
                        <li className={styles.numberedItem}>
                            считать скачивания и, при наличии согласия, посещения сайта;
                        </li>
                        <li className={styles.numberedItem}>
                            выполнять требования законодательства о бухгалтерском и налоговом учёте.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        4.2. Оператор не принимает решений, порождающих юридические последствия для Субъекта, только на основании автоматизированной обработки.
                    </p>
                </section>

                {/* 05. Правовые основания обработки */}
                <section id="legal" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>05</span>
                        <h2 className={styles.sectionTitle}>Правовые основания обработки</h2>
                    </div>
                    <p className={styles.sectionText}>
                        5.1. Обработка ведётся на следующих основаниях (ст. 6 ФЗ-152):
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            согласие Субъекта: форма пожеланий, страница оплаты, статистика посещений;
                        </li>
                        <li className={styles.numberedItem}>
                            исполнение договора (публичной оферты): работа приложения, проверка ключа, учёт часов, поддержка;
                        </li>
                        <li className={styles.numberedItem}>
                            исполнение обязанностей, возложенных законом: бухгалтерский и налоговый учёт;
                        </li>
                        <li className={styles.numberedItem}>
                            законные интересы Оператора: безопасность серверов и исправление ошибок, если это не нарушает права Субъекта.
                        </li>
                    </ol>
                </section>

                {/* 06. Способы и сроки обработки */}
                <section id="methods" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>06</span>
                        <h2 className={styles.sectionTitle}>Способы и сроки обработки</h2>
                    </div>
                    <p className={styles.sectionText}>
                        6.1. Обработка персональных данных осуществляется автоматизированным способом
                        с использованием средств вычислительной техники, а также без использования средств
                        автоматизации (в случае обращений в техническую поддержку).
                    </p>
                    <p className={styles.sectionText}>
                        6.2. Персональные данные хранятся на серверах, расположенных на территории
                        Российской Федерации, в соответствии с ч. 5 ст. 18 ФЗ-152.
                    </p>
                    <p className={styles.sectionText}>
                        6.3. Сроки хранения:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            сведения о лицензии и устройстве: срок использования приложения и 1 год после него;
                        </li>
                        <li className={styles.numberedItem}>
                            сведения о платежах: 5 лет;
                        </li>
                        <li className={styles.numberedItem}>
                            технические данные приложения, скачиваний и журналы серверов: до 12 месяцев;
                        </li>
                        <li className={styles.numberedItem}>
                            пожелания и обращения в поддержку: 2 года.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        6.4. По истечении сроков хранения персональные данные уничтожаются в течение
                        30 (тридцати) календарных дней.
                    </p>
                </section>

                {/* 07. Передача данных третьим лицам */}
                <section id="transfer" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>07</span>
                        <h2 className={styles.sectionTitle}>Передача данных третьим лицам</h2>
                    </div>
                    <p className={styles.sectionText}>
                        7.1. Оператор передаёт данные только в необходимом объёме:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            <strong>ЮKassa</strong>: проведение платежа;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>Beget</strong>: отправка писем с лицензионным ключом;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>хостинг-провайдеру</strong> в России: размещение серверов;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>ООО «ЯНДЕКС»</strong> (Яндекс Метрика) и <strong>ООО «ВК»</strong> (Top.Mail.Ru): статистика посещений, только после согласия;
                        </li>
                        <li className={styles.numberedItem}>
                            <strong>государственным органам</strong>: по законному требованию.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        7.2. Оператор не передаёт за границу данные, собранные на сайте и в приложении. Шрифты и другие файлы сайта размещены на сервере Оператора.
                    </p>
                    <p className={styles.sectionText}>
                        7.3. Telegram является сторонним сервисом. Если Субъект пишет в Telegram-бот, сообщение проходит через этот сервис по его правилам. Вместо этого можно написать на support@speechshield.ru.
                    </p>
                    <p className={styles.sectionText}>
                        7.4. Оператор не продаёт персональные данные и не передаёт их для рекламы.
                    </p>
                </section>

                {/* 08. Файлы cookie */}
                <section id="cookies" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>08</span>
                        <h2 className={styles.sectionTitle}>Файлы cookie</h2>
                    </div>
                    <p className={styles.sectionText}>
                        8.1. Необходимые данные в браузере: выбор по cookie и номер платежа, чтобы показать его результат. Без них эти функции не работают.
                    </p>
                    <p className={styles.sectionText}>
                        8.2. Статистика: счётчики Яндекс Метрика и Top.Mail.Ru получают IP-адрес, cookie, сведения о браузере и устройстве, адреса страниц, источник перехода и клики. Они включаются только после нажатия «Разрешить».
                    </p>
                    <p className={styles.sectionText}>
                        8.3. Изменить выбор можно в любой момент: «Настройки cookie» внизу главной страницы. После отказа счётчики отключаются, а их cookie на нашем сайте удаляются.
                    </p>
                </section>

                {/* 09. Права субъекта */}
                <section id="rights" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>09</span>
                        <h2 className={styles.sectionTitle}>Права субъекта персональных данных</h2>
                    </div>
                    <p className={styles.sectionText}>
                        9.1. В соответствии с ФЗ-152 Субъект имеет право:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            Получать информацию об обработке своих персональных данных (ст. 14 ФЗ-152);
                        </li>
                        <li className={styles.numberedItem}>
                            Требовать уточнения, блокирования или уничтожения персональных данных,
                            если они являются неполными, устаревшими, неточными (ст. 14 ФЗ-152);
                        </li>
                        <li className={styles.numberedItem}>
                            Отозвать согласие на обработку персональных данных (ст. 9 ФЗ-152);
                        </li>
                        <li className={styles.numberedItem}>
                            Требовать удаления всех персональных данных («право на забвение»);
                        </li>
                        <li className={styles.numberedItem}>
                            Обжаловать действия Оператора в Роскомнадзор или в суд (ст. 17 ФЗ-152).
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        9.2. Для реализации указанных прав Субъект направляет запрос на адрес
                        support@speechshield.ru с пометкой «Персональные данные». Запрос должен содержать:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>ФИО Субъекта;</li>
                        <li className={styles.numberedItem}>Адрес электронной почты, который Субъект указывал Оператору;</li>
                        <li className={styles.numberedItem}>Суть требования.</li>
                    </ol>
                    <p className={styles.sectionText}>
                        9.3. Оператор обязан дать ответ на запрос Субъекта или его представителя
                        в течение 10 (десяти) рабочих дней с момента получения запроса
                        (ст. 20 ФЗ-152).
                    </p>
                    <div className={styles.highlight}>
                        <p>
                            9.4. При отзыве согласия на обработку персональных данных Оператор прекращает
                            обработку и уничтожает данные в течение 30 (тридцати) календарных дней,
                            за исключением данных, хранение которых требуется по законодательству РФ
                            (бухгалтерская документация и т.д.).
                        </p>
                    </div>
                </section>

                {/* 10. Меры по защите данных */}
                <section id="security" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>10</span>
                        <h2 className={styles.sectionTitle}>Меры по защите данных</h2>
                    </div>
                    <p className={styles.sectionText}>
                        10.1. Оператор принимает необходимые и достаточные организационные и технические
                        меры для защиты персональных данных в соответствии с Постановлением Правительства
                        РФ от 01.11.2012 № 1119 и Приказом ФСТЭК России от 18.02.2013 № 21:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            Шифрование данных при передаче (TLS);
                        </li>
                        <li className={styles.numberedItem}>
                            Разграничение доступа к персональным данным между сотрудниками;
                        </li>
                        <li className={styles.numberedItem}>
                            Регулярное резервное копирование;
                        </li>
                        <li className={styles.numberedItem}>
                            Мониторинг и логирование доступа к данным;
                        </li>
                        <li className={styles.numberedItem}>
                            Защита от несанкционированного доступа к серверной инфраструктуре;
                        </li>
                        <li className={styles.numberedItem}>
                            Регулярное обновление программного обеспечения и средств защиты.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        10.2. Доступ к персональным данным имеют только уполномоченные сотрудники Оператора,
                        которые ознакомлены с требованиями законодательства о персональных данных
                        и настоящей Политикой.
                    </p>
                    <p className={styles.sectionText}>
                        10.3. В случае инцидента, повлёкшего неправомерную передачу (утечку) персональных
                        данных, Оператор обязуется уведомить Роскомнадзор в течение 24 (двадцати четырёх)
                        часов с момента обнаружения инцидента, а также предоставить результаты внутреннего
                        расследования в течение 72 (семидесяти двух) часов (ст. 21.1 ФЗ-152).
                    </p>
                    <p className={styles.sectionText}>
                        10.4. Оператор обязуется незамедлительно уведомить Субъектов, чьи данные могли
                        быть затронуты инцидентом, о характере нарушения и принятых мерах.
                    </p>
                </section>

                {/* 11. Изменение Политики */}
                <section id="changes" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>11</span>
                        <h2 className={styles.sectionTitle}>Изменение Политики</h2>
                    </div>
                    <p className={styles.sectionText}>
                        11.1. Оператор вправе вносить изменения в настоящую Политику. Новая редакция
                        вступает в силу с момента размещения на сайте speechshield.ru/privacy.
                    </p>
                    <p className={styles.sectionText}>
                        11.2. Если для новой цели или нового состава данных нужно согласие, Оператор запросит его отдельно. Продолжение использования сайта или приложения согласием не считается.
                    </p>
                    <p className={styles.sectionText}>
                        11.3. Дата последнего обновления указана в начале документа.
                    </p>
                </section>

                {/* 12. Контактная информация */}
                <section id="contacts" className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionNumber}>12</span>
                        <h2 className={styles.sectionTitle}>Контактная информация</h2>
                    </div>
                    <p className={styles.sectionText}>
                        12.1. По всем вопросам, связанным с обработкой персональных данных, Субъект может
                        обратиться к Оператору:
                    </p>
                    <ol className={styles.numberedList}>
                        <li className={styles.numberedItem}>
                            Электронная почта: support@speechshield.ru (с пометкой «Персональные данные»);
                        </li>
                        <li className={styles.numberedItem}>
                            Почтовый адрес: 423465, Республика Татарстан, г. Альметьевск,
                            ул. Белоглазова, д. 48, кв. 57;
                        </li>
                        <li className={styles.numberedItem}>
                            Телефон: +7 (919) 620-43-46.
                        </li>
                    </ol>
                    <p className={styles.sectionText}>
                        12.2. Уполномоченным органом по защите прав субъектов персональных данных является
                        Федеральная служба по надзору в сфере связи, информационных технологий и массовых
                        коммуникаций (Роскомнадзор), сайт: rkn.gov.ru.
                    </p>
                </section>

                {/* Contacts card */}
                <div className={styles.contacts}>
                    <h2 className={styles.contactsTitle}>Реквизиты оператора</h2>
                    <div className={styles.contactsGrid}>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>Наименование</div>
                            <div className={styles.contactValue}>ООО «СПИЧШИЛДДЕВЕЛОПМЕНТ»</div>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>ИНН</div>
                            <div className={styles.contactValue}>6319267810</div>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>ОГРН</div>
                            <div className={styles.contactValue}>1256300023913</div>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>Юридический адрес</div>
                            <div className={styles.contactValue}>423465, Республика Татарстан, г. Альметьевск, ул.
                                Белоглазова, д. 48, кв. 57
                            </div>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>Электронная почта</div>
                            <div className={styles.contactValue}>support@speechshield.ru</div>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactLabel}>Телефон</div>
                            <div className={styles.contactValue}>+7 (919) 620-43-46</div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className={styles.footer}>
                &copy; 2027 SpeechShield. Все права защищены.
            </footer>
        </div>
    );
};

export default Privacy;
