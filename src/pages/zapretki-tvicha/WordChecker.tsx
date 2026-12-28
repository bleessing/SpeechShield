import {type FormEvent, useState} from 'react';
import {sendGoal} from '../../utils/metrika.ts';
import {checkPhrase, LEVELS} from './words.ts';
import styles from './ZapretkiTvicha.module.css';

const EXAMPLES = ['даун', 'симп', 'куколд', 'додик'];

/** Слово проверяется в браузере и никуда не отправляется. */
const WordChecker = () => {
    const [text, setText] = useState('');
    const [checked, setChecked] = useState('');
    const found = checked ? checkPhrase(checked) : null;

    const check = (value: string) => {
        setText(value);
        setChecked(value.trim());
        if (value.trim()) sendGoal('zapretki_word_checked');
    };
    const submit = (e: FormEvent) => {
        e.preventDefault();
        check(text);
    };

    return (
        <section className={styles.checker} aria-labelledby="checker-title">
            <h2 id="checker-title" className={styles.checker_title}>Проверить слово</h2>
            <form className={styles.checker_form} onSubmit={submit}>
                <input
                    className={`${styles.checker_input} ym-disable-keys`}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Введите слово"
                    aria-label="Слово для проверки"
                    maxLength={100}
                    autoComplete="off"
                />
                <button className={styles.checker_button}>Проверить</button>
            </form>
            <div className={styles.checker_examples}>
                <span>Часто спрашивают:</span>
                {EXAMPLES.map((word) => (
                    <button key={word} type="button" onClick={() => check(word)}>{word}</button>
                ))}
            </div>
            <div aria-live="polite">
                {checked && (found ? (
                    <div className={styles.verdict} data-level={found.level}>
                        <strong>«{found.word}»: {LEVELS[found.level].title.toLowerCase()}</strong>
                        <p>{found.why}</p>
                    </div>
                ) : (
                    <div className={styles.verdict}>
                        <strong>«{checked}»: в нашем списке нет</strong>
                        <p>
                            Это не значит, что можно. Спросите себя: унижает ли слово человека за расу,
                            национальность, ориентацию или инвалидность? Если да, это запретка.
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WordChecker;
