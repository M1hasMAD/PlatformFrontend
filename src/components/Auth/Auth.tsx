import React from 'react';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';

import Heading from '@/ui/Heading';
import Button, { BUTTON_VARIANTS, BUTTON_SIZES} from '@/ui/Button';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';

import styles from './styles.module.css';

const Auth = () => {
    const { t } = useTranslation('auth');
    const router = useRouter();

    const getAuthLink = () => {
        if (router.query.redirect_url) {
            return `${process.env.NEXT_PUBLIC_SIGNIN_DISCORD_API_URL}?redirect_url=${router.query.redirect_url}`;
        }

        return process.env.NEXT_PUBLIC_SIGNIN_DISCORD_API_URL;
    };

    return (
        <div>
            <Heading level={1}>{t('AUTH_TITLE_TEXT')}</Heading>

            <Text
                className={styles.subtitleFirst}
                variant={TEXT_VARIANTS.bodyBig}
                color={TEXT_COLORS.secondary}
            >
                {t('AUTH_SUBTITLE_TEXT_FIRST')}
            </Text>
            <Text
                className={styles.subtitleSecond}
                variant={TEXT_VARIANTS.bodyBig}
                color={TEXT_COLORS.secondary}
            >
                {t('AUTH_SUBTITLE_TEXT_SECOND')}
            </Text>
            
            <Button
                text={t('DISCORD_BUTTON_TEXT')}
                href={getAuthLink()}
                variant={BUTTON_VARIANTS.primary}
                size={BUTTON_SIZES.large}
                startIcon="discord"
            />
        </div>
    );
};

export default Auth;
