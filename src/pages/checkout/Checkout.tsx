import {useSeo} from '../../seo/useSeo.ts';
import {useState, useMemo} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import styles from './Checkout.module.css';
import ok from '../../assets/icons/Group.svg';
import Header from "../../components/header/Header.tsx";
import {CONSENT_VERSION, sendGoal} from '../../utils/metrika.ts';
import {useNoindex} from '../../utils/seo.ts';

interface PlanData {
    name: string;
    monthlyPrice: number;
    annualPrice: number;
    features: string[];
}

const plans: Record<string, PlanData> = {
    standard: {
        name: 'Стандарт',
        monthlyPrice: 299,
        annualPrice: 2390,
        features: [
            'Защита голоса в реальном времени',
            'Работа с OBS Studio',
            'Обработка нескольких источников звука',
            'Свои слова и звуки',
            'Статистика срабатываний',
        ],
    },
    pro: {
        name: 'Про',
        monthlyPrice: 499,
        annualPrice: 3990,
        features: [
            'Всё из тарифа Стандарт',
            'Приоритетная поддержка',
        ],
    },
};

const Checkout = () => {
    useSeo('/checkout');
    useNoindex();
    const [searchParams] = useSearchParams();
    const planKey = searchParams.get('plan') || 'standard';
    const plan = plans[planKey] || plans.standard;

    const [isAnnual, setIsAnnual] = useState(false);
    const [email, setEmail] = useState('');
    const [ofertaChecked, setOfertaChecked] = useState(false);
    const [privacyChecked, setPrivacyChecked] = useState(false);

    const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
    const periodLabel = isAnnual ? 'год' : 'месяц';

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const isEmailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email]);
    const isFormValid = isEmailValid && ofertaChecked && privacyChecked && !isLoading;

    const handleSubmit = async () => {
        if (!isFormValid) return;
        sendGoal(`checkout_submit_${planKey}`);
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('https://api.speechshield.ru/payments/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    plan_type: planKey,
                    billing_period: isAnnual ? 'annual' : 'monthly',
                    email,
                    consent_version: CONSENT_VERSION
                })
            });

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.detail || 'Ошибка при создании платежа');
            }

            const { confirmation_url, payment_id } = await res.json();
            localStorage.setItem('payment_id', payment_id);
            sendGoal('checkout_payment_created');
            window.location.href = confirmation_url;
        } catch (e: any) {
            setError(e.message || 'Произошла ошибка. Попробуйте позже.');
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <Header/>

            <main className={styles.content}>
                <div className={styles.hero}>
                    <h1 className={styles.title}>Оформление подписки</h1>
                    <p className={styles.subtitle}>Тариф «{plan.name}»</p>
                </div>

                {/* Tariff card */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>{plan.name}</h2>
                        <div className={styles.priceBlock}>
                            <span className={styles.price}>{price} ₽</span>
                            <span className={styles.pricePeriod}>/ {periodLabel}</span>
                        </div>
                    </div>

                    {/* Period toggle */}
                    <div className={styles.toggle}>
                        <button
                            className={`${styles.toggleBtn} ${!isAnnual ? styles.toggleActive : ''}`}
                            onClick={() => setIsAnnual(false)}
                        >
                            Месяц
                        </button>
                        <button
                            className={`${styles.toggleBtn} ${isAnnual ? styles.toggleActive : ''}`}
                            onClick={() => setIsAnnual(true)}
                        >
                            Год <span className={styles.saveBadge}>-33%</span>
                        </button>
                    </div>

                    <ul className={styles.features}>
                        {plan.features.map((f, i) => (
                            <li key={i} className={styles.featureItem}>
                                <img src={ok} alt="" className={styles.featureIcon}/>
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Payment form */}
                <div className={styles.form}>
                    <label className={styles.label}>
                        Электронная почта
                        <input
                            type="email"
                            className={`${styles.input} ym-disable-keys`}
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <span className={styles.inputHint}></span>
                    </label>

                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            checked={ofertaChecked}
                            onChange={(e) => setOfertaChecked(e.target.checked)}
                        />
                        <span>
                            Я согласен с{' '}
                            <Link to="/oferta" target="_blank">Публичной офертой</Link>
                        </span>
                    </label>

                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            checked={privacyChecked}
                            onChange={(e) => setPrivacyChecked(e.target.checked)}
                        />
                        <span>
                            Даю{' '}
                            <Link to="/soglasie#oplata" target="_blank">согласие на обработку персональных данных</Link>
                        </span>
                    </label>

                    {error && <p className={styles.hint} style={{color: '#ef4444'}}>{error}</p>}

                    <button
                        className={styles.payBtn}
                        disabled={!isFormValid}
                        onClick={handleSubmit}
                    >
                        {isLoading ? 'Перенаправление...' : `Оплатить ${price} ₽`}
                    </button>

                    <p className={styles.hint}>
                        После оплаты лицензионный ключ будет отправлен на указанную почту.{' '}
                        <Link to="/privacy" target="_blank">Политика конфиденциальности</Link>
                    </p>
                </div>
            </main>

            <footer className={styles.footer}>
                &copy; 2027 SpeechShield. Все права защищены.
            </footer>
        </div>
    );
};

export default Checkout;
