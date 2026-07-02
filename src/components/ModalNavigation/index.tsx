import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

import { useAppStateContext } from '@/core/AppStateProvider';

import styles from './styles.module.css';
import classNames from 'classnames';

type Props = {
    children: React.ReactNode;
    isOpen: boolean;
    onClose: () => void;
}

const ModalNavigation = ({ children, isOpen, onClose }: Props) => {
    const [isAnimating, setIsAnimating] = useState(false);
    const { isEditMode } = useAppStateContext();

    const { asPath } = useRouter();

    useEffect(() => {
        if (isOpen) {
            onClose();
        }
    }, [asPath]);

    useEffect(() => {
        if (isOpen) {
            setIsAnimating(true);
            document.body.style.overflow = 'hidden'; // Block scroll
        }

        return () => {
            document.body.style.overflow = 'auto';
            setIsAnimating(false);
        };
    }, [isOpen]);


    const modalContentStyle = {
        transform: isAnimating
            ? 'translateX(0)'
            : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
    };

    const isHidden = !isOpen ? { display: 'none' } : {};
    return (
        <div className={styles.modal} style={isHidden}>
            <div onClick={onClose} className={styles.closeModalWrap} />
            <div
                className={classNames(styles.modalContent, {
                    [styles.modalContentAdmin]: isEditMode
                })}
                style={modalContentStyle}
            >
                {children}
            </div>
        </div>
    );
};

export default ModalNavigation;