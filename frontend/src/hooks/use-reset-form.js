import { useStore } from 'react-redux';
import { useEffect } from 'react';

export const useResetForm = (reset) => {
    const store = useStore();
    useEffect(() => {
        let currentWaslogout = store.getState().app.wasLogout;

        const unsubscirbe = store.subscribe(() => {
            let previousWasLogout = currentWaslogout;
            currentWaslogout = store.getState().app.wasLogout;

            if (currentWaslogout !== previousWasLogout) {
                reset();
            }
        });

        return unsubscirbe;
    }, [reset, store]);
};
