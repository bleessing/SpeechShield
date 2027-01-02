import './App.css'
import {Routes, Route, useLocation} from 'react-router-dom';
import {lazy, Suspense, useEffect} from 'react';
import Home from './pages/home/Home.tsx';
import Cookie from './components/cookie/Cookie.tsx';

// Тяжёлые текстовые страницы грузим отдельными чанками — они не нужны посетителю главной
const Oferta = lazy(() => import('./pages/oferta/Oferta.tsx'));
const Privacy = lazy(() => import('./pages/privacy/Privacy.tsx'));
const Soglasie = lazy(() => import('./pages/soglasie/Soglasie.tsx'));
const Checkout = lazy(() => import('./pages/checkout/Checkout.tsx'));
const CheckoutSuccess = lazy(() => import('./pages/checkout/CheckoutSuccess.tsx'));
const ZapretkiTvicha = lazy(() => import('./pages/zapretki-tvicha/ZapretkiTvicha.tsx'));
const NotFound = lazy(() => import('./pages/not-found/NotFound.tsx'));
const MikrofonObs = lazy(() => import('./pages/mikrofon-obs/MikrofonObs.tsx'));
const ZvukCenzury = lazy(() => import('./pages/zvuk-cenzury/ZvukCenzury.tsx'));
const Instrukciya = lazy(() => import('./pages/instrukciya/Instrukciya.tsx'));

function ScrollToTop() {
    const {pathname, hash} = useLocation();
    useEffect(() => {
        if (!hash) {
            window.scrollTo({top: 0, behavior: 'instant'});   // плавная прокрутка ложно засчитывала дочитывание
            return;
        }
        // Страница из отдельного файла появляется не сразу: ждём раздел до двух секунд
        let tries = 20;
        const timer = setInterval(() => {
            const target = document.getElementById(hash.slice(1));
            target?.scrollIntoView({behavior: 'instant'});
            if (target || --tries === 0) clearInterval(timer);
        }, 100);
        return () => clearInterval(timer);
    }, [pathname, hash]);
    return null;
}

// Роутер снаружи: в браузере BrowserRouter, при сборке страниц StaticRouter
function App() {
    return (
        <>
            <ScrollToTop/>
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/oferta" element={<Oferta/>}/>
                    <Route path="/privacy" element={<Privacy/>}/>
                    <Route path="/soglasie" element={<Soglasie/>}/>
                    <Route path="/checkout" element={<Checkout/>}/>
                    <Route path="/checkout/success" element={<CheckoutSuccess/>}/>
                    <Route path="/zapretki-tvicha" element={<ZapretkiTvicha/>}/>
                    <Route path="/instrukciya" element={<Instrukciya/>}/>
                    <Route path="/mikrofon-obs" element={<MikrofonObs/>}/>
                    <Route path="/zvuk-cenzury" element={<ZvukCenzury/>}/>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </Suspense>
            <Cookie/>
        </>
    )
}

export default App
