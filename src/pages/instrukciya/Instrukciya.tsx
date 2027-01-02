import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import Footer from '../../components/footer/Footer.tsx';
import styles from './Instrukciya.module.css';
import {GUIDE_FAQ} from './faq.ts';
import {SHOTS} from './shots.ts';
import {sendGoal} from '../../utils/metrika.ts';
import {useSeo} from '../../seo/useSeo.ts';
import {useScrollGoals} from '../../hooks/useScrollGoals.ts';

const handleDownload = () => {
    sendGoal('instrukciya_cta_download');
    const link = document.createElement('a');
    link.href = 'https://api.speechshield.ru/downloads/file';
    link.download = '';
    link.click();
};

const CONTENTS = [
    ['need', 'Что понадобится'],
    ['install', 'Шаг 1. Установите программу'],
    ['cable', 'Шаг 2. Поставьте виртуальный микрофон'],
    ['obs', 'Шаг 3. Включите связь в OBS'],
    ['setup', 'Шаг 4. Пройдите настройку'],
    ['start', 'Шаг 5. Включите защиту'],
    ['check', 'Шаг 6. Проверьте перед эфиром'],
    ['finish', 'Как закончить стрим'],
    ['apps', 'Discord, браузер и игра'],
    ['words', 'Свои слова'],
    ['sound', 'Чем закрывать мат'],
    ['other', 'Если стримите не через OBS'],
    ['plans', 'Тарифы и ключ'],
    ['faq', 'Если что-то не так'],
];

const Shot = ({name, alt, children}: { name: keyof typeof SHOTS; alt: string; children?: ReactNode }) => (
    <figure className={styles.shot}>
        <a href={`/guide/${name}.webp`} target="_blank" rel="noopener" title="Открыть крупно">
            <img src={`/guide/${name}.webp`} alt={alt} width={SHOTS[name][0]} height={SHOTS[name][1]} loading="lazy"/>
        </a>
        {children && <figcaption>{children}</figcaption>}
    </figure>
);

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

/** Схема окна OBS. Надписи взяты из русского перевода OBS. */
const ObsServer = () => (
    <figure className={styles.shot}>
        <div className={styles.obs} role="img"
             aria-label="Схема: в меню «Сервис» пункт «Настройки сервера WebSocket», в окне стоит галочка «Включить сервер WebSocket»">
            <div className={styles.obs_menu}>
                <span>Файл</span><span>Редактирование</span><span>Вид</span><b>Сервис</b><span>Справка</span>
            </div>
            <div className={styles.obs_drop}>Настройки сервера WebSocket</div>
            <div className={styles.obs_window}>
                <div className={styles.obs_title}>Настройки сервера WebSocket</div>
                <div className={styles.obs_check}><i>✓</i>Включить сервер WebSocket</div>
                <div className={styles.obs_field}><span>Порт сервера</span><em>4455</em></div>
                <div className={styles.obs_field}><span>Пароль сервера</span><em>••••••••</em></div>
                <div className={styles.obs_buttons}><b>OK</b><span>Применить</span></div>
            </div>
        </div>
        <figcaption>Схема окна OBS. Порт и пароль менять и переписывать не нужно.</figcaption>
    </figure>
);

const MIXER: [string, boolean, string][] = [
    ['SpeechShield (голос)', true, 'чистый голос, его слышат зрители'],
    ['Mic/Aux', false, 'обычный микрофон, выключен на время защиты'],
    ['Звук рабочего стола', true, 'игра и музыка, сдвинуты вместе с голосом'],
];

const ObsMixer = () => (
    <figure className={styles.shot}>
        <div className={styles.obs} role="img"
             aria-label="Схема микшера OBS: SpeechShield (голос) включён, обычный микрофон выключен, звук рабочего стола включён">
            <div className={styles.obs_title}>Микшер звука</div>
            {MIXER.map(([name, on, note]) => (
                <div className={styles.obs_channel} key={name} data-on={on}>
                    <span>{name}</span><div className={styles.obs_level}/><small>{on ? 'включён' : 'выключен'}: {note}</small>
                </div>
            ))}
        </div>
        <figcaption>Так выглядит микшер OBS, когда защищён только ваш голос. Названия ваших источников могут отличаться.</figcaption>
    </figure>
);

const Instrukciya = () => {
    useSeo('/instrukciya');
    useScrollGoals('instrukciya');

    return (
        <div className={styles.page}>
            <Header/>
            <article className={styles.article}>
                <nav aria-label="breadcrumb" className={styles.breadcrumbs}>
                    <Link to="/">Главная</Link>
                    <span className={styles.breadcrumb_sep}>/</span>
                    <span>Инструкция</span>
                </nav>

                <h1 className={styles.h1}>Как настроить SpeechShield: инструкция с&nbsp;картинками</h1>
                <p className={styles.lead}>
                    Программа слушает микрофон, находит мат и&nbsp;запретки и&nbsp;закрывает их до&nbsp;того,
                    как слово услышат зрители. Настроить её нужно один раз. Дальше перед стримом вы нажимаете одну кнопку.
                </p>
                <div className={styles.meta}><time dateTime="2027-01-02">Обновлено 2 января 2027</time></div>

                <nav className={styles.toc} aria-label="Содержание">
                    <h2 className={styles.toc_title}>Содержание</h2>
                    <ul className={styles.toc_list}>
                        {CONTENTS.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
                    </ul>
                </nav>

                <section id="need">
                    <h2 className={styles.h2}>Что понадобится</h2>
                    <ul className={styles.list}>
                        <li>Компьютер с <strong>Windows 10 или 11</strong>. Чтобы проверять ещё и Discord, браузер или игру, нужна Windows 11.</li>
                        <li><strong>OBS Studio</strong>. Для чистого звука из игры нужна версия 30.1 или новее.</li>
                        <li><strong>VB-CABLE</strong>, бесплатный виртуальный микрофон. Поставим его на втором шаге.</li>
                        <li><strong>Интернет</strong>, чтобы проверить лицензию и получить свежий список слов. Сам голос распознаётся на вашем компьютере и никуда не отправляется.</li>
                    </ul>
                </section>

                <section id="install">
                    <h2 className={styles.h2}>Шаг 1. Установите программу</h2>
                    <Steps items={[
                        ['Скачайте установщик', 'Нажмите «Скачать SpeechShield» внизу этой страницы. Скачивайте программу только с нашего сайта.'],
                        ['Запустите его', 'Нажимайте «Далее», в конце программа откроется сама. Права администратора не нужны.'],
                    ]}/>
                    <div className={styles.warning}>
                        <strong>Windows или антивирус не даёт запустить файл?</strong> Проверьте, что скачали его
                        с&nbsp;speechshield.ru. Если да, напишите в&nbsp;поддержку и&nbsp;приложите снимок сообщения.
                        Отключать антивирус не&nbsp;нужно.
                    </div>
                </section>

                <section id="cable">
                    <h2 className={styles.h2}>Шаг 2. Поставьте виртуальный микрофон</h2>
                    <p>
                        VB-CABLE работает как невидимый провод: SpeechShield отдаёт в&nbsp;него чистый голос,
                        а&nbsp;OBS его оттуда берёт. Если провода нет, программа скажет об&nbsp;этом сама.
                    </p>
                    <Shot name="kabel" alt="Экран «Где вы стримите?»: программа предлагает скачать VB-CABLE">
                        Жёлтый блок виден, только пока VB-CABLE не установлен.
                    </Shot>
                    <Steps items={[
                        ['Нажмите «Скачать»', <>Откроется сайт разработчика, <a className={styles.inline_link} href="https://vb-audio.com/Cable/" target="_blank" rel="noopener noreferrer">vb-audio.com/Cable</a>. Скачайте архив для Windows и распакуйте его в любую папку. Если сайт не открывается, <a className={styles.inline_link} href="https://api.speechshield.ru/downloads/vbcable">скачайте тот же архив через наш сервер</a>.</>],
                        ['Запустите VBCABLE_Setup_x64', 'Щёлкните по файлу правой кнопкой и выберите «Запуск от имени администратора», затем «Install Driver».'],
                        ['Перезагрузите компьютер', 'После этого снова откройте SpeechShield. Виртуальный микрофон программа найдёт сама.'],
                    ]}/>
                    <div className={styles.note}>
                        <strong>Пропал звук в наушниках?</strong> Иногда Windows после установки сама переключает
                        звук на&nbsp;VB-CABLE. Нажмите на&nbsp;значок громкости и&nbsp;снова выберите свои наушники.
                    </div>
                </section>

                <section id="obs">
                    <h2 className={styles.h2}>Шаг 3. Включите связь в OBS</h2>
                    <p>Это делается один раз. После этого SpeechShield будет настраивать OBS за&nbsp;вас.</p>
                    <Steps items={[
                        ['Откройте OBS', 'В верхнем меню выберите «Сервис» → «Настройки сервера WebSocket».'],
                        ['Поставьте галочку «Включить сервер WebSocket»', 'Нажмите «OK». Пароль переписывать не нужно: программа возьмёт его из OBS сама.'],
                    ]}/>
                    <ObsServer/>
                </section>

                <section id="setup">
                    <h2 className={styles.h2}>Шаг 4. Пройдите настройку</h2>
                    <p>Откройте в&nbsp;SpeechShield раздел «Подключение». Программа задаст четыре коротких вопроса.</p>

                    <h3 className={styles.h3}>1. Где вы стримите</h3>
                    <p>Выберите «OBS». Рядом должно появиться зелёное «подключён». OBS в&nbsp;это время должен быть открыт.</p>
                    <Shot name="obs" alt="Первый шаг настройки: выбран OBS, состояние «подключён»"/>

                    <h3 className={styles.h3}>2. Какой у вас микрофон</h3>
                    <p>Выберите микрофон и&nbsp;скажите что-нибудь. Если полоска двигается, программа вас слышит.</p>
                    <Shot name="mikrofon" alt="Второй шаг настройки: выбран микрофон, полоска громкости заполнена"/>

                    <h3 className={styles.h3}>3. Дополнительные источники</h3>
                    <p>
                        Ваш голос проверяется всегда. Здесь можно добавить программы, где материться могут другие.
                        Если стримите без них, нажмите «Далее». Подробнее в&nbsp;разделе{' '}
                        <a className={styles.inline_link} href="#apps">«Discord, браузер и&nbsp;игра»</a>.
                    </p>
                    <Shot name="istochniki" alt="Третий шаг настройки: добавлен источник Discord"/>

                    <h3 className={styles.h3}>4. Проверка звука</h3>
                    <p>
                        Выберите наушники и&nbsp;нажмите «Проверить». Вы&nbsp;услышите себя так, как услышат зрители,
                        с&nbsp;задержкой. В&nbsp;эфир при этом ничего не&nbsp;идёт. Закончив, нажмите «Выключить».
                    </p>
                    <Shot name="proverka" alt="Четвёртый шаг настройки: выбраны наушники, кнопка «Проверить»"/>

                    <p>Готово. Теперь в&nbsp;«Подключении» видно всё сразу, и&nbsp;любую строку можно изменить.</p>
                    <Shot name="gotovo" alt="Раздел «Подключение» после настройки: OBS подключён, микрофон выбран"/>
                </section>

                <section id="start">
                    <h2 className={styles.h2}>Шаг 5. Включите защиту</h2>
                    <p>Откройте OBS, перейдите в&nbsp;раздел «Эфир» и&nbsp;нажмите «Включить защиту».</p>
                    <Shot name="vklyuchit" alt="Главный экран: защита выключена, кнопка «Включить защиту»"/>
                    <p>Через несколько секунд экран станет зелёным. За&nbsp;это время программа сама:</p>
                    <ul className={styles.list}>
                        <li>добавит чистый голос во все сцены OBS;</li>
                        <li>выключит в OBS обычный микрофон, чтобы мат не прошёл мимо;</li>
                        <li>сдвинет камеру и игру вместе с голосом, чтобы губы совпадали со звуком.</li>
                    </ul>
                    <Shot name="zashchita" alt="Главный экран: «Эфир защищён», лента звука и список заглушённых слов">
                        Справа на ленте то, что вы говорите сейчас. Слева то, что уже слышат зрители. Красным отмечены закрытые слова.
                    </Shot>
                    <div className={styles.note}>
                        <strong>Клавиша F9</strong> мгновенно выключает ваш голос в&nbsp;эфире, даже поверх игры.
                        Нажмите её ещё раз, чтобы вернуть звук.
                    </div>
                </section>

                <section id="check">
                    <h2 className={styles.h2}>Шаг 6. Проверьте перед эфиром</h2>
                    <Steps items={[
                        ['Запишите полминуты в OBS', 'Нажмите «Начать запись» и скажите пару фраз с матом. В эфир ничего не пойдёт.'],
                        ['Послушайте запись', 'Слова должны быть закрыты, а ваш голос должен звучать один раз, без эха.'],
                        ['Посмотрите на губы', 'Если вы в кадре, губы должны совпадать с голосом.'],
                    ]}/>
                    <ObsMixer/>
                    <p>
                        Если в&nbsp;OBS случайно включить обычный микрофон, программа это заметит
                        и&nbsp;станет красной. Нажмите «Исправить».
                    </p>
                    <Shot name="ne-zashchishchen" alt="Красное предупреждение «Эфир не защищён» с кнопкой «Исправить»"/>
                </section>

                <section id="finish">
                    <h2 className={styles.h2}>Как закончить стрим</h2>
                    <Steps items={[
                        ['Остановите эфир в OBS', 'Сам OBS пока не закрывайте.'],
                        ['Нажмите в SpeechShield «Выключить»', 'Программа вернёт OBS как было: включит обычный микрофон и уберёт задержку.'],
                        ['Загляните в «После стрима»', 'Там видно, сколько слов закрыто и какие. Если слово обычное, нажмите «Зря», и в следующий раз программа его не тронет.'],
                    ]}/>
                    <Shot name="otchet" alt="Раздел «После стрима»: время в эфире и список заглушённых слов"/>
                </section>

                <section id="apps">
                    <h2 className={styles.h2}>Discord, браузер и игра</h2>
                    <p>
                        SpeechShield может закрывать мат друзей в&nbsp;Discord, в&nbsp;видео из&nbsp;браузера
                        и&nbsp;в&nbsp;голосовом чате игры. Вы&nbsp;слышите всё как обычно, а&nbsp;зрителям уходит чистый звук.
                        Нужны тариф Стандарт или Про и&nbsp;Windows&nbsp;11.
                    </p>
                    <Steps items={[
                        ['Включите звук в нужной программе', 'Например, зайдите в голосовой канал Discord. Так программа появится в списке.'],
                        ['Откройте «Подключение» → «Доп. источники» → «Изменить»', 'Нажмите «Добавить источник» и выберите программу. Если её нет, нажмите «Обновить список». Вместе с микрофоном можно проверять до четырёх источников.'],
                        ['Включите защиту', 'На главном экране у каждого источника должно быть «под защитой».'],
                    ]}/>
                    <Shot name="discord" alt="Главный экран: под защитой микрофон и Discord"/>
                    <div className={styles.note}>
                        <strong>Общий звук компьютера на&nbsp;это время выключается</strong>, иначе непроверенный Discord
                        прошёл&nbsp;бы мимо фильтра. Если проверяете Discord или браузер, звук игры программа
                        возьмёт из&nbsp;захвата игры в&nbsp;OBS. Если захвата нет или нужна музыка, добавьте
                        в&nbsp;OBS источник «Захват звука приложения».
                    </div>
                    <p>Браузер проверяется целиком: мат закроется и&nbsp;в&nbsp;видео, и&nbsp;в&nbsp;музыке.</p>
                </section>

                <section id="words">
                    <h2 className={styles.h2}>Свои слова</h2>
                    <p>
                        Мат и&nbsp;слова, за&nbsp;которые банят, уже есть в&nbsp;списке, и&nbsp;мы его обновляем.
                        В&nbsp;разделе «Мои слова» добавьте своё: имя, город, ник или целую фразу. Программа закроет слово во&nbsp;всех падежах.
                    </p>
                    <Shot name="slova" alt="Раздел «Мои слова»: добавленные слова и кнопка «Проверить голосом»"/>
                    <ul className={styles.list}>
                        <li>Пишите русскими буквами, как слово звучит: «скайрим», а не «Skyrim».</li>
                        <li>Нажмите «Проверить голосом» и скажите слово, а потом две короткие фразы с ним. Программа ответит, ловит ли она его, и запомнит ваше произношение. Имена и ники лучше проверять всегда.</li>
                        <li>Менять слова можно, пока защита выключена.</li>
                    </ul>
                </section>

                <section id="sound">
                    <h2 className={styles.h2}>Чем закрывать мат</h2>
                    <p>
                        Внизу главного экрана выберите, что зрители услышат вместо слова: тишину, «бип», мяуканье
                        или свой звук в&nbsp;формате WAV: <Link className={styles.inline_link} to="/zvuk-cenzury">готовые можно скачать у&nbsp;нас</Link>. Нажмите на&nbsp;вариант, чтобы его послушать.
                    </p>
                    <Shot name="zvuk" alt="Выбор звука: тишина, бип, мяу, кря, пружина, каждый раз разный, свой звук"/>
                </section>

                <section id="other">
                    <h2 className={styles.h2}>Если стримите не через OBS</h2>
                    <Steps items={[
                        ['В «Подключении» выберите «Другая программа»', 'VB-CABLE нужен и здесь.'],
                        ['В своей программе для стрима выберите микрофон «CABLE Output»', 'Обычный микрофон в ней выключите.'],
                        ['Сдвиньте картинку сами', 'В чужой программе SpeechShield этого сделать не может. Найдите в ней задержку видео и поставьте примерно 3,2 секунды. Если такой настройки нет, губы будут опережать голос.'],
                    ]}/>
                </section>

                <section id="plans">
                    <h2 className={styles.h2}>Тарифы и ключ</h2>
                    <div className={styles.plans_grid}>
                        <div className={styles.plan_card}>
                            <div className={styles.plan_name}>Бесплатный</div>
                            <div className={styles.plan_price}>0 ₽</div>
                            <ul className={styles.plan_features}>
                                <li>Ваш голос</li><li>Связь с OBS</li><li>Свои слова и звуки</li><li>20 часов в месяц</li>
                            </ul>
                        </div>
                        <div className={`${styles.plan_card} ${styles.plan_card_highlight}`}>
                            <div className={styles.plan_name}>Стандарт</div>
                            <div className={styles.plan_price}>299 ₽<span>/мес</span></div>
                            <ul className={styles.plan_features}>
                                <li>Всё из Бесплатного без лимита часов</li><li>Звук игры и Discord</li><li>История стримов</li>
                            </ul>
                        </div>
                        <div className={styles.plan_card}>
                            <div className={styles.plan_name}>Про</div>
                            <div className={styles.plan_price}>499 ₽<span>/мес</span></div>
                            <ul className={styles.plan_features}>
                                <li>Всё из Стандарта</li><li>Быстрая поддержка</li>
                            </ul>
                        </div>
                    </div>
                    <p className={styles.after_plans}>
                        Оформить подписку можно на&nbsp;<Link className={styles.inline_link} to="/#payments">странице тарифов</Link>.
                        Ключ придёт на&nbsp;почту. Откройте в&nbsp;программе раздел «Подписка», вставьте ключ и&nbsp;нажмите «Активировать».
                    </p>
                    <Shot name="podpiska" alt="Раздел «Подписка»: тарифы и поле для ключа"/>
                </section>

                <section id="faq">
                    <h2 className={styles.h2}>Если что-то не так</h2>
                    {GUIDE_FAQ.map((x) => (
                        <details key={x.q} className={styles.faq_item}>
                            <summary className={styles.faq_question}>{x.q}</summary>
                            <p className={styles.faq_answer}>{x.a}</p>
                        </details>
                    ))}
                </section>

                <section className={styles.cta_section}>
                    <h2 className={styles.h2}>Готовы попробовать?</h2>
                    <p>20 часов защиты в&nbsp;месяц бесплатно.</p>
                    <button className={styles.cta_button_large} onClick={handleDownload}>Скачать SpeechShield</button>
                    <p className={styles.cta_sub}>Для Windows 10 и 11</p>
                </section>
            </article>
            <Footer/>
        </div>
    );
};

export default Instrukciya;
