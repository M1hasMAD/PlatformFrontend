import { useEffect, useState } from 'react';

const useIsInBrowserCheck = () => {
    const [hasWindow, setHasWindow] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setHasWindow(true);
        }
    }, []);

    return hasWindow;
};

export default useIsInBrowserCheck;