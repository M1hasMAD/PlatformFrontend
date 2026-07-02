import React, { createContext, useState } from 'react';

export const MenuContext = createContext({
    isOpen: false,
    toggleMenu: () => {
        console.log('error: MenuContext must be used within a MenuProvider');
    },
});

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <MenuContext.Provider value={{ isOpen, toggleMenu }}>
            {children}
        </MenuContext.Provider>
    );
};

export default MenuContext;