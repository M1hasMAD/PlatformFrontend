import React from 'react';
import { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useState, useEffect } from 'react';
import Head from 'next/head';

import { useBrand } from '@/core/brand/BrandProvider';
import CourseCard from '@/models/course/CourseCard';
import CoursesLayout from '@/models/course/ui/CoursesLayout';
import Teaser from '@/ui/Teaser';

import { dehydrate, QueryClient, useQuery } from '@tanstack/react-query';
import { queryConfig } from '@/core/reactQuery/config';
import { CourseCardFragment, fetchCourses } from '@/core/api/courses';
import { fetchUser } from '@/core/api/users';

const PageCourses = () => {
    const { brand } = useBrand();
    const { t } = useTranslation('course');

    const { data, isLoading } = useQuery({
        queryKey: ['courses'],
        queryFn: () => fetchCourses(),
    });

    const [description, setDescription] = useState('');
    const [title, setTitle] = useState('');
    const [imageName, setImageName] = useState('');

    useEffect(() => {
        // Fetch descriptions and titles from i18n resources
        const descriptions = t<any>('COURSES_PAGE_DESCRIPTION', { returnObjects: true }) as string[] | undefined;
        const titles = t<any>('COURSES_PAGE_TITLE', { returnObjects: true }) as string[] | undefined;

        // Generate a random index after component mounts
        const randomIndex = Math.floor(Math.random() * (descriptions?.length || 1));
        const selectedDescription = descriptions?.[randomIndex] || 'Каталог приобритенных и бесплатных курсов';
        const selectedTitle = titles?.[randomIndex] || 'Страница всех курсов';

        if (selectedDescription == 'Джейсон Стетхэм') {
            setImageName(`/${brand}/images/coursesTeaserJason.png`);
        }

        // Set state
        setDescription(selectedDescription);
        setTitle(selectedTitle);
    }, []);

    if (isLoading) return null;
    return (
        <>
            <Head> <title>{'Все курсы'}</title> </Head>

            <CoursesLayout teaser={
                <Teaser
                    title={title}
                    description={description}
                    image={imageName}
                />
            }>
                {data?.map((node: CourseCardFragment) => (
                    <CourseCard
                        key={node.id}
                        id={node.id}
                        name={node.name}
                        description={node.description}
                        image={node.image}
                        isFree={node.isFree}
                        isEnrolled={node.isEnrolled}
                        landingPageUrl={node.landingPageUrl}
                    />
                ))}
            </CoursesLayout>
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {

    const queryClient = new QueryClient(queryConfig);

    await queryClient.fetchQuery({
        queryKey: ['courses'],
        queryFn: () => fetchCourses(ctx),
    });


    await queryClient.fetchQuery({
        queryKey: ['user'],
        queryFn: () => fetchUser(ctx)
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
            ...(await serverSideTranslations(ctx.locale || process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string, [
                'common', 'course'
            ])),
        },
    };
};

export default PageCourses;
