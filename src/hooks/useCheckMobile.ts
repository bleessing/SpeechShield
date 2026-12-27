import {useSyncExternalStore} from "react";

const subscribe = (onChange: () => void) => {
    window.addEventListener('resize', onChange);
    return () => window.removeEventListener('resize', onChange);
};

const useCheckMobileScreen = () => ({
    // Готовые страницы собираются без окна: там считаем, что экран широкий
    isMobile: useSyncExternalStore(subscribe, () => window.innerWidth <= 768, () => false),
});
export default useCheckMobileScreen;
