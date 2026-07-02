import React from 'react';
import { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { dehydrate, QueryClient } from '@tanstack/react-query';

import { queryConfig } from '@/core/reactQuery/config';
import { getMyCookie } from '@/utils/getCookie';
import { fetchNavigation, fetchStreams } from '@/core/api/courses';

const PageCourse = () => {

    return <div>Loading...</div>;
};

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {
    const queryClient = new QueryClient(queryConfig);

    const savedLessonId = getMyCookie(ctx.params?.course as string, ctx);

    const courseId = ctx.params?.course as string;

    const streams = await queryClient.fetchQuery({
        queryKey: ['streams', courseId],
        queryFn: () => fetchStreams(courseId, ctx),
    });

    const streamIdFromCookie = getMyCookie('streamId:' + courseId, ctx);

    const streamId = streamIdFromCookie || streams?.[0]?.id || undefined;

    const navigation = await queryClient.fetchQuery({
        queryKey: ['navigation', ctx.params?.course, streamId],
        queryFn: () => fetchNavigation(courseId, streamId, ctx),
    });

    if (savedLessonId) {
        if (navigation) {
            return {
                redirect: {
                    permanent: false,
                    destination: `/courses/${ctx.params?.course}/${savedLessonId}`
                }
            };
        }
    }

    const lessonId = navigation?.modules?.[0]?.lessons?.[0]?.id;

    if (lessonId) {
        return {
            redirect: {
                permanent: false,
                destination: `/courses/${ctx.params?.course}/${lessonId}`
            }
        };
    }

    if (navigation?.modules?.length === 0) {
        return {
            redirect: {
                permanent: false,
                destination: '/courses'
            }
        };
    }
    return {
        props: {
            dehydratedState: dehydrate(queryClient),
        },
    };
};


export default PageCourse;
