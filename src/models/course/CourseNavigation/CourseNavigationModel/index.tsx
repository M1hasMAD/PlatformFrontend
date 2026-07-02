import { useMediaQuery } from 'react-responsive';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { setCookie } from '@/utils/cookies';
import CourseNavigation from '../CourseNavigation';
import Text, { TEXT_VARIANTS } from '@/ui/Text';
import Paper from '@/ui/Paper';

import styles from './styles.module.css';
import Accordion from '@/ui/Accordion';
import CourseNavigationLessonItemLayout from '../../ui/CourseNavigationLessonItemLayout';
import { fetchNavigation, fetchStreams } from '@/core/api/courses';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';
import { getMyCookie } from '@/utils/getCookie';

type Stream = {
    courseId: string;
    created: string;
    description: string;
    endDate: string;
    id: string;
    startDate: string;
    status: string;
    updated: string;
};

export const CourseNavigationModel = () => {
    const [currentStream, setCurrentStream] = useState<Stream | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' }); // @todo: move to custom hook
    const { asPath, query } = useRouter();
    const { isAdmin } = useUserContext();

    const { data: streams } = useQuery({
        queryKey: ['streams'],
        queryFn: () => fetchStreams(query.course as string),
        enabled: !isAdmin
    });

    const streamId = currentStream?.id || getMyCookie('streamId:' + query?.course);

    const { data: navigation } = useQuery({
        queryKey: ['navigation', query?.course],
        queryFn: () => fetchNavigation(query?.course as string, streamId),
    });

    useEffect(() => {
        if (query?.course && query?.lesson) {
            setCookie({
                name: query.course as string,
                value: query.lesson as string,
            });
        }
    }, [asPath]);

    useEffect(() => {
        if (streams && streams.length > 0 && currentStream === null) {
            handleChangeCurrentStream(streams[0]);
        }
    }, [streams]);

    const handleChangeCurrentStream = useCallback((stream: Stream) => {
        setCurrentStream(stream);
        setCookie({
            name: 'streamId:' + query.course,
            value: stream.id as string,
        });
    }, []);

    const isStreamsCourse = useMemo(() => streams && streams.length > 0, [streams]);
    const variant = useMemo(() => isMobile ? 'bodySmall' : 'bodyMedium', [isMobile]);

    return (
        <Paper className={styles.rootPaper}>
            {isMobile && <Text variant={TEXT_VARIANTS.subtitleLittle} className={styles.title}>{navigation?.name}</Text>}
            {isStreamsCourse && (
                <Accordion
                    className={styles.accordion}
                    isExpanded={isOpen}
                    onChange={() => setIsOpen(!isOpen)}
                    summary={
                        <div>
                            <Text variant={variant}>{currentStream?.description || 'Загрузкa...'}</Text>
                        </div>
                    }
                >
                    {streams && streams.map((stream: Stream) => (
                        <CourseNavigationLessonItemLayout
                            key={stream.id}
                            onClick={() => {
                                handleChangeCurrentStream(stream);
                                setIsOpen(false);
                            }}
                            isPublished={true}
                        >
                            <Text variant={variant} color='inherit' tag='div'>{stream.description}</Text>
                        </CourseNavigationLessonItemLayout>
                    ))}
                </Accordion>
            )}

            {navigation && (
                <CourseNavigation
                    navigation={navigation}
                    currentCourseId={query.course as string}
                    currentLessonId={query.lesson as string}
                    streamId={currentStream?.id}
                />
            )}
        </Paper>
    );
};