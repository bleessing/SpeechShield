import {sendGoal} from '../../utils/metrika.ts';
import {HOME_FAQ} from './homeFaq.ts';
import styles from './HomeFaq.module.css';

const HomeFaq = () => (
    <section className={styles.container} id="faq">
        <h2 className={styles.title}>Частые вопросы</h2>
        <div>
            {HOME_FAQ.map((x) => (
                <details key={x.q} className={styles.item} onToggle={(e) => e.currentTarget.open && sendGoal('home_faq_opened')}>
                    <summary className={styles.question}>{x.q}</summary>
                    <p className={styles.answer}>{x.a}</p>
                </details>
            ))}
        </div>
    </section>
);

export default HomeFaq;
