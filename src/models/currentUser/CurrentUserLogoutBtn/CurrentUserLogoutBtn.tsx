import React, {useState} from 'react';
import { useRouter } from 'next/router';
import classNames from 'classnames';

import Icon from '@/ui/Icon';
import ClickOutside from '@/utils/ClickOutside';
import { removeCookie } from '@/utils/cookies';

import styles from './styles.module.css';

type Props = {
    size?: 'extraSmall' | 'small' | 'medium'
}

const CurrentUserLogoutBtn = ({size = 'medium'}: Props) => {
    const [isLogoutStarted, setIsLogoutStarted] = useState(false);
    const router = useRouter();

    const handleClick = () => {
        if (isLogoutStarted) {
            removeCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE_KEY as string);
            router.push('/auth');
        } else {
            setIsLogoutStarted(true);
        }
    };

    const handleClickOutside = () => {
        setIsLogoutStarted(false);
    };

    return (
        <ClickOutside onClickOutside={handleClickOutside}>
            <button onClick={handleClick} className={classNames(styles.logoutBtn, styles[size], {[styles.isActive]: isLogoutStarted})}>
                <Icon name="logout" size='extraSmall' />
            </button>
        </ClickOutside>
    );
};

export default CurrentUserLogoutBtn;