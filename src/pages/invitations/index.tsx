import React, { useState, useEffect } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { dehydrate, QueryClient, useMutation, useQuery } from '@tanstack/react-query';

import { TextField, Checkbox, FormControlLabel, Grid, Paper, Select, MenuItem } from '@mui/material';
import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from '@/ui/Button';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import { IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';
import Head from 'next/head';
import useIsInBrowserCheck from '@/utils/useIsInBrowserCheck';
import { generatedInvitationLink } from '@/core/api/invitations';
import { CourseCardFragment, fetchCourses, fetchStreams, Stream } from '@/core/api/courses';

import styles from './styles.module.css';

const PageInvitations: React.FC = () => {
    const router = useRouter();
    const isInBrowser = useIsInBrowserCheck();

    const { data: courses, isLoading: isLoadingCourses } = useQuery({
        queryKey: ['courses'],
        queryFn: () => fetchCourses(),
    });

    const generatedLink = useMutation({
        mutationFn: (body: any) => generatedInvitationLink(body),
        onError: (error) => {
            setErrorText(error.message);
        },
        onSuccess: (data) => {
            setInviteLink(data.link);
        },
    });

    const [selectedStreamId, setSelectedStreamId] = useState<string | ''>('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [customerFirstName, setCustomerFirstName] = useState<string>('');
    const [customerLastName, setCustomerLastName] = useState<string>('');

    const [courseId, setCourseId] = useState<string | ''>('');

    const { data: streams } = useQuery({
        queryKey: ['streams', courseId],
        queryFn: () => fetchStreams(courseId),
    });

    const [role, setRole] = useState('user');

    const [isSendByEmailChecked, setIsSendByEmailChecked] = useState<boolean>(false);
    const [inviteLink, setInviteLink] = useState<string | null>(null);
    const [errorText, setErrorText] = useState<string | null>(null);
    const [selectedTariff, setSelectedTariff] = useState<string>('');

    const { id } = useUserContext();

    useEffect(() => {
        if (id === undefined) {
            return;
        }
    }, [id]);

    useEffect(() => {
        if (courseId !== '') {
            setSelectedStreamId('');
        }
    }, [courseId]);

    const { t } = useTranslation('invitations');

    if (!isInBrowser) {
        return null;
    }

    if (isLoadingCourses) {
        return null;
    }

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        setInviteLink(null);
        setErrorText(null);

        generatedLink.mutate({
            CreatorId: id,
            StreamId: selectedStreamId !== '' ? selectedStreamId : null,
            CustomerEmail: customerEmail,
            FirstName: customerFirstName,
            LastName: customerLastName,
            CourseId: courseId,
            Tariff: selectedTariff,
            Role: role,
            SendInviteByEmail: isSendByEmailChecked,
        });
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(inviteLink!);
    };

    const handleCopyErrorText = () => {
        navigator.clipboard.writeText(errorText!);
    };

    const fieldsData = [
        {
            type: 'textFiels',
            label: t('INPUT_FIRST_NAME_TEXT'),
            value: customerFirstName,
            onChange: (value: string) => setCustomerFirstName(value),
            required: true,
        },
        {
            type: 'textFiels',
            label: t('INPUT_LAST_NAME_TEXT'),
            value: customerLastName,
            onChange: (value: string) => setCustomerLastName(value),
            required: true,
        },
        {
            type: 'textFiels',
            label: t('INPUT_EMAIL_TEXT'),
            value: customerEmail,
            onChange: (value: string) => setCustomerEmail(value),
            required: true,
        },
        {
            type: 'select',
            value: courseId,
            onChange: (value: string) => setCourseId(value),
            required: true,
            label: t('SELECT_COURSE_TEXT'),
            items: courses?.map((node: CourseCardFragment) => (
                <MenuItem key={node.id} value={node.id}>{node.name}</MenuItem>
            )),
        },
        {
            type: 'select',
            value: selectedStreamId,
            onChange: (value: string) => setSelectedStreamId(value),
            required: true,
            label: t('SELECT_STREAM_ID_TEXT'),
            items: streams?.map((stream: Stream) => (
                <MenuItem key={stream.id} value={stream.id}>{stream.description}</MenuItem>
            )),
            isHidden: streams?.length === 0
        },
        {
            type: 'select',
            value: selectedTariff,
            onChange: (value: string) => setSelectedTariff(value),
            required: true,
            label: t('SELECT_TARIFF_TEXT'),
            items: ['База', 'Стандарт', 'Легенда'].map((tariff) => (
                <MenuItem key={tariff} value={tariff}>{tariff}</MenuItem>
            )),
        },
        {
            type: 'select',
            value: role,
            onChange: (value: string) => setRole(value),
            required: true,
            label: t('SELECT_ROLE_TEXT'),
            items: [
                { value: 'admin', name: 'Админ' },
                { value: 'curator', name: 'Куратор' },
                { value: 'mentor', name: 'Ментор' },
                { value: 'user', name: 'Пользователь' }
            ].map((role) => (
                <MenuItem key={role.value} value={role.value}>{role.name}</MenuItem>
            )),
        },
        {
            type: 'checkbox',
            label: t('SEND_BY_EMAIL_TEXT'),
            value: isSendByEmailChecked,
            onChange: (checked: boolean) => setIsSendByEmailChecked(checked),
            gridProps: {
                display: 'flex',
                direction: 'column'
            },
        },
    ];

    const fields = (
        <>
            {fieldsData.map(field => {
                if (field.isHidden) return null;

                let content = null;
                if (field.type === 'textFiels') {
                    content = (
                        <TextField
                            fullWidth
                            label={field.label}
                            value={field.value}
                            onChange={e => field.onChange(e.target.value as never)}
                            required={field.required}
                        />
                    );
                }
                if (field.type === 'select') {
                    content = (
                        <Select
                            fullWidth
                            value={field.value}
                            displayEmpty
                            onChange={e => field.onChange(e.target.value as never)}
                            required
                        >
                            <MenuItem value="" disabled>{field.label}</MenuItem>
                            {field.items}
                        </Select>
                    );
                }
                if (field.type === 'checkbox') {
                    content = (
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={field.value as boolean}
                                    onChange={(e) => field.onChange(e.target.checked as never)}
                                />
                            }
                            label={field.label}
                        />
                    );
                }
                return (
                    <Grid item xs={12} key={field.label}>
                        {content}
                    </Grid>
                );
            })}
        </>
    );
    const isDisabledButton = customerFirstName === '' || customerLastName === '' || customerEmail === '' || !customerEmail.includes('@') || courseId === '' || selectedTariff === '' || (streams && streams.length > 0 ? selectedStreamId === '' : false);
    return (
        <div>
            <Head> <title>{'Админ'}</title> </Head>
            <Text
                className={styles.subtitleFirst}
                variant={TEXT_VARIANTS.bodyBig}
                color={TEXT_COLORS.primary}
            >
                {t('INVITATIONS_TITLE_TEXT')}
            </Text>
            <Paper style={{ padding: 20, maxWidth: 600, margin: '20px auto' }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {fields}
                        <Grid item xs={12}>
                            <Button
                                text={t('BUTTON_TEXT')}
                                onClick={handleSubmit}
                                variant={BUTTON_VARIANTS.primary}
                                size={BUTTON_SIZES.large}
                                startIcon="link"
                                isDisabled={isDisabledButton}
                            />
                        </Grid>
                        {inviteLink && (
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label={t('GENERATED_LINK_TEXT')}
                                    color={TEXT_COLORS.primary}
                                    value={inviteLink}
                                    InputProps={{
                                        readOnly: true,
                                        endAdornment: (
                                            <IconButton onClick={handleCopyLink} edge="end" color={TEXT_COLORS.primary}>
                                                <ContentCopyIcon />
                                            </IconButton>
                                        ),
                                    }}
                                />
                            </Grid>
                        )}
                        {errorText && (
                            <Grid item xs={12}>
                                <Text
                                    className={styles.subtitleFirst}
                                    variant={TEXT_VARIANTS.bodyMedium}
                                    color={TEXT_COLORS.error}
                                >
                                    {t('ERROR_LINK_TEXT')}
                                </Text>
                                <TextField
                                    fullWidth
                                    color={TEXT_COLORS.warning}
                                    value={errorText}
                                    InputProps={{
                                        readOnly: true,
                                        endAdornment: (
                                            <IconButton onClick={handleCopyErrorText} edge="end" color={TEXT_COLORS.warning}>
                                                <ContentCopyIcon />
                                            </IconButton>
                                        ),
                                    }}
                                />
                            </Grid>
                        )}
                    </Grid>
                </form>
            </Paper>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {
    const queryClient = new QueryClient();

    await queryClient.fetchQuery({
        queryKey: ['courses'],
        queryFn: () => fetchCourses(ctx),
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
            ...(await serverSideTranslations(ctx.locale || process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string, [
                'common', 'course', 'invitations'
            ])),
        },
    };

};

export default PageInvitations;