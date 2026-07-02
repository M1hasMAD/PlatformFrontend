import React, { createContext, useState, useContext } from 'react';
import Notification from '../NotificationBar';
import { NotificationVariantsType } from '@/core/notification/types';

type NotificationStateType = {
    title: string;
    description: string;
    variant: NotificationVariantsType;
}

type NotificationContextType = { showNotification: (showNotificationDTO: NotificationStateType) => void}

const NotificationContext = createContext<NotificationContextType>({ 
    showNotification: () => {
        console.error('Notifications is not ready yet');
    }
});

type Props = {
    children: React.ReactNode;
}

const NotificationProvider = ({ children }: Props) => {
    const [notificationState, setNotificationState] = useState<NotificationStateType | null>(null);

    const showNotification = ({
        title,
        description,
        variant,
    }: NotificationStateType) => {
        setNotificationState({ title, description, variant });
    };

    const hideNotification = () => {
        setNotificationState(null);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notificationState &&
                <Notification
                    key={Math.random()}
                    title={notificationState.title}
                    description={notificationState.description}
                    variant={notificationState.variant}
                    onClose={hideNotification}
                />
            }
        </NotificationContext.Provider>
    );
};

export const useNotification = (): NotificationContextType => useContext(NotificationContext);

export default NotificationProvider;
