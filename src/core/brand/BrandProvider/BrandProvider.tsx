import React, { createContext, useState, useContext } from 'react';

export const BRANDS = {
    faang: 'faang',
    geeks: 'geeks',
} as const;

type BrandType = keyof typeof BRANDS;

type BrandContextType = {
    brand: BrandType;
}

const BrandContext = createContext<BrandContextType>({ 
    brand: process.env.NEXT_PUBLIC_BRAND_ALIAS as BrandType,
});

type Props = {
    children: React.ReactNode;
}

const BrandProvider = ({ children }: Props) => {
    const [brand] = useState<BrandType>(process.env.NEXT_PUBLIC_BRAND_ALIAS as BrandType);

    return (
        <BrandContext.Provider value={{brand}}>
            {children}
        </BrandContext.Provider>
    );
};

export const useBrand = (): BrandContextType => useContext(BrandContext);

export default BrandProvider;
