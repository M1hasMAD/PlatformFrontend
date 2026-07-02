import React from 'react';

import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from '@/ui/Button';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';
import Image from '@/ui/Image';

import styles from './styles.module.css';
import Link from 'next/link';

interface ModalProps {
    onClickOnDiscord: () => void;
    message: string;
    buttonText: string;
    brand: string;
}

const Modal: React.FC<ModalProps> = ({ onClickOnDiscord, message, buttonText, brand }) => {
    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modal}>
                <GridContainer>
                    <GridItem span={12} >
                        <Image src={`/${brand}/images/popup-header.png`} alt={'sample'} />
                    </GridItem>
                </GridContainer>
                <GridContainer>
                    <GridItem span={12} className={styles.modalBody} alignX="center" alignY='center'>
                        {message}
                    </GridItem>
                    <GridItem span={12} className={styles.modalFooter} alignX="center" alignY="center">
                        <Button
                            onClick={onClickOnDiscord}
                            className='discord-button'
                            text={buttonText}
                            variant={BUTTON_VARIANTS.primary}
                            size={BUTTON_SIZES.large}
                            startIcon="discord"
                        />
                    </GridItem>
                </GridContainer>
            </div>
        </div>
    );
};

export default Modal;