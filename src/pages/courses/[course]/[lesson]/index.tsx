import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { dehydrate, QueryClient, useQuery } from '@tanstack/react-query';

import { setCookie } from '@/utils/cookies';
import Lesson from '@/models/lesson/Lesson';
import { CourseNavigationModel } from '@/models/course/CourseNavigation/CourseNavigationModel';
import { queryConfig } from '@/core/reactQuery/config';
import { fetchLessonInfo } from '@/core/api/lessons';
import { fetchUser } from '@/core/api/users';
import { fetchStreams } from '@/core/api/courses';

const PageLesson = () => {
    const { asPath, query } = useRouter();

    const { data: lesson } = useQuery({
        queryKey: ['lessonInfo', query.lesson],
        queryFn: () => fetchLessonInfo(query.lesson as string),
    });

    useEffect(() => {
        if (query?.course && query?.lesson) {
            setCookie({
                name: query.course as string,
                value: query.lesson as string
            });
        }
    }, [asPath]);

    if (!lesson) return null;

    return (
        <>
            <Lesson
                navigation={<CourseNavigationModel />}
                data={lesson}
                courseName={lesson.courseName}
            />
        </>
    );
};

export default PageLesson;

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {
    const queryClient = new QueryClient(queryConfig);

    await queryClient.prefetchQuery({
        queryKey: ['user'],
        queryFn: () => fetchUser(ctx)
    });

    await queryClient.prefetchQuery({
        queryKey: ['lessonInfo', ctx.params?.lesson],
        queryFn: () => fetchLessonInfo(ctx.params?.lesson as string, ctx),
    });

    await queryClient.prefetchQuery({
        queryKey: ['streams', ctx.params?.course],
        queryFn: () => fetchStreams(ctx.params?.course as string, ctx),
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
            ...(await serverSideTranslations(ctx.locale || process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string, [
                'common',
                'content',
                'admin',
                'lesson',
            ])),
        }
    };
};
