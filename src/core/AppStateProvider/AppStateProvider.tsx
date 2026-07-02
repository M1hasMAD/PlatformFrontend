import React, { createContext, useContext, useState } from 'react';
import { Switch } from '@mui/material';
import { useMediaQuery } from 'react-responsive';

import { useUserContext } from '@/models/currentUser/CurrentUserProvider';

type AppStateProviderContextType = {
    isEditMode: boolean;
    setIsEditMode?: (val: boolean) => void;
}

type Props = {
    children: React.ReactNode;
};

const Context = createContext<AppStateProviderContextType>({
    isEditMode: false,
});

const CurrentUserProvider = ({ children }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' }); // @todo: move to custom hook
    const { isAdmin } = useUserContext();
    const [isEditMode, setIsEditMode] = useState(false);

    const handleEditMode = (val: boolean) => {
        if (isAdmin) {
            setIsEditMode(val);
        }
    };

    const contextData: AppStateProviderContextType = {
        isEditMode: isEditMode,
        setIsEditMode: handleEditMode
    };

    return (
        <>
            {isAdmin && !isMobile && (
                <Switch
                    sx={{ position: 'fixed', opacity: 0.5, right: 0, top: 0, zIndex: 4 }} 
                    checked={isEditMode}
                    onChange={() => setIsEditMode(!isEditMode)}
                />
            )}
            <Context.Provider value={contextData}>{ children }</Context.Provider>
        </>
    );
};

export const useAppStateContext = (): AppStateProviderContextType => useContext(Context);

export default CurrentUserProvider;