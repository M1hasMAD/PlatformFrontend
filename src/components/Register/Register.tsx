import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import Heading from '@/ui/Heading';
import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from '@/ui/Button';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import styles from './styles.module.css';
import Modal from '@/layouts/components/ModalLayout/Modal';
import { useBrand } from '@/core/brand/BrandProvider';



const Register = () => {
    const { t } = useTranslation('register');
    const router = useRouter();
    const { brand } = useBrand();

    const [responseData, setResponseData] = useState<any>(null);
    const [showModal, setShowModal] = useState(false);
    const openedDiscord = useRef(false);

    useEffect(() => {
        const fetchData = async (code: string) => {
            try {
                const backendEndpoint = process.env.NEXT_PUBLIC_REST_API_URL + '/invitations' as string;

                document.cookie = `inviteCode=${code}; path=/; domain=${process.env.NEXT_PUBLIC_DOMAIN}`;

                const response = await fetch(`${backendEndpoint}?code=${code}`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const responseData = await response.json();
                setResponseData(responseData);

                if (responseData.discordInvite && !openedDiscord.current) {
                    const discordWindow = window.open(responseData.discordInvite, '_blank');
                    openedDiscord.current = true;

                    if (!discordWindow) {
                        setShowModal(true);
                        return;
                    }
                }

                if (responseData.platformRedirectUrl) {
                    window.location.href = responseData.platformRedirectUrl;
                }

            } catch (error) {
                setResponseData({ error: 'Failed to fetch data' });
            }
        };

        if (router.query.code) {
            const code = router.query.code as string;
            fetchData(code);
        }
    }, [router.query.code]);

    const getRegistrLink = () => {
        return responseData?.platformRedirectUrl;
    };

    const platformRedirectUrl = responseData?.platformRedirectUrl;
    const discordInviteUrl = responseData?.discordInvite;
    const handleCloseModal = () => {
        setShowModal(false);
    };

    const handleClickOnDiscord = () => {
        window.open(discordInviteUrl, '_blank');
        if (platformRedirectUrl) {
            window.location.href = platformRedirectUrl;
        }
    };

    return (
        <div>
            <Heading level={1}>{t('AUTH_TITLE_TEXT')}</Heading>
            {showModal && (
                <Modal
                    onClickOnDiscord={handleClickOnDiscord}
                    message={t('MODAL_MESSAGE_TEXT')}
                    buttonText={t('MODAL_DISCORD_BTN_TEXT')}
                    brand={brand}
                />
            )}

            <div>

            </div>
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
                href={getRegistrLink()}
                variant={BUTTON_VARIANTS.primary}
                size={BUTTON_SIZES.large}
                startIcon='discord'
            />
        </div>
    );
};

export default Register;
