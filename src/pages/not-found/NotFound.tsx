import {Link} from 'react-router-dom';
import Header from '../../components/header/Header.tsx';
import Footer from '../../components/footer/Footer.tsx';
import {useSeo} from '../../seo/useSeo.ts';
import styles from './NotFound.module.css';

const NotFound = () => {
    useSeo('/404');
    return (
        <>
            <Header/>
            <main className={styles.page}>
                <h1>Такой страницы нет</h1>
                <p>Возможно, ссылка устарела.</p>
                <Link to="/">На главную</Link>
            </main>
            <Footer/>
        </>
    );
};

export default NotFound;
