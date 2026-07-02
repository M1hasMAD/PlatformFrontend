import { Fireworks } from '@/ui/Firework';
import React, { createContext, useEffect, useState } from 'react';

export const FireworksContext = createContext({
    toggleFireworks: () => {
        console.log('error: MenuContext must be used within a MenuProvider');
    },
});

export const FireworksProvider = ({ children }: { children: React.ReactNode }) => {
    const [isShowFireworks, setIsShowFireworks] = useState(false);

    const toggleFireworks = () => setIsShowFireworks(!isShowFireworks);

    useEffect(() => {
        if (!isShowFireworks) return;
        const timer = setTimeout(() => {
            toggleFireworks();
        }, 1500);

        return () => clearTimeout(timer);
    }, [isShowFireworks]);

    return (
        <FireworksContext.Provider value={{ toggleFireworks }}>
            {isShowFireworks && <Fireworks autorun={{ speed: 2, duration: 1500 }} />}
            {children}
        </FireworksContext.Provider>
    );
};

export default FireworksProvider;