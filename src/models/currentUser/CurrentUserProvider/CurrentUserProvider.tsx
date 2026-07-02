import React, { createContext, useContext } from 'react';

import { useQuery } from '@tanstack/react-query';
import { fetchUser } from '@/core/api/users';

type CurrentUserProviderContextType = {
    id: string | null;
    name: string | null;
    email: string | null;
    avatarUrl: string | null;
    isAdmin: boolean;
}

type Props = {
    children: React.ReactNode;
};

const Context = createContext<CurrentUserProviderContextType>({
    id: null,
    email: null,
    name: null,
    avatarUrl: null,
    //todo: consider changing to underfine, otherwise it's not clear if user was already loaded
    isAdmin: false,
});

export enum UserRole {
    Admin = 'Admin',
    Curator = 'Curator',
    Menthor = 'Menthor',
    User = 'User',
}
export type User = {
    avatarUrl: string;
    created: string; // Date in ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)
    description: string;
    email: string;
    id: string;
    isVerified: boolean;
    name: string;
    updated: string; // Date in ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)
    userRole: UserRole;
};

const CurrentUserProvider = ({ children }: Props) => {
    const { data } = useQuery({
        queryKey: ['user'],
        queryFn: () => fetchUser()
    });

    const isAdmin = data?.userRole === UserRole.Admin || data?.userRole === UserRole.Curator;

    const contextData: CurrentUserProviderContextType = {
        id: data?.id || null,
        name: data?.name || null,
        email: data?.email || null,
        avatarUrl: data?.avatarUrl || null,
        isAdmin: isAdmin
    };

    return (
        <Context.Provider value={contextData}>{children}</Context.Provider>
    );
};

export const useUserContext = (): CurrentUserProviderContextType => useContext(Context);

export default CurrentUserProvider;