import {useEffect} from 'react';
import {sendGoal} from '../utils/metrika.ts';

/** Цели «дочитал до половины» и «до конца»: по одному разу за просмотр. */
export const useScrollGoals = (page: string) => {
    useEffect(() => {
        const left = new Set([50, 95]);
        const onScroll = () => {
            const read = 100 * window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            for (const mark of left) {
                if (read < mark) continue;
                left.delete(mark);
                sendGoal(`${page}_scroll_${mark === 50 ? 50 : 100}`);
            }
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [page]);
};
