import React, { useContext } from 'react';
import classNames from 'classnames';

import { useBrand, BRANDS } from '@/core/brand/BrandProvider';

import { ReactComponent as FaangLogoIcon } from '/public/faang/icons/logo.svg';
import { ReactComponent as GeeksLogoIcon } from '/public/geeks/icons/logo.svg';

import styles from './styles.module.css';
import { useRouter } from 'next/router';
import MenuContext from '@/core/MenuContext';

type Props = {
    className?: string;
}
const Logo = ({ className }: Props) => {
    const {brand} = useBrand();
    const router = useRouter();
    const { isOpen, toggleMenu } = useContext(MenuContext);
    
    const handleClick = () => {
        isOpen && toggleMenu();
        router.push('/');
    };

    return (
        <div onClick={handleClick} className={classNames(className, styles.logo)}>
            {brand === BRANDS.faang ? (
                <FaangLogoIcon viewBox="0 0 204 57" className={classNames(styles.logoIcon, styles.logoFaang)} />
            ) : (
                <GeeksLogoIcon viewBox="0 0 210 33" className={classNames(styles.logoIcon, styles.logoGeeks)} />
            )}
        </div>
    );
};

export default Logo;