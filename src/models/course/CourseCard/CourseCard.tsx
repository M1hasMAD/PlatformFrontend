import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import useAmlitude from '@/lib/amplitude/useAmplitude';

import { useNotification } from '@/core/notification/NotificationProvider';
import CourseCardUi from '../ui/CourseCardUi';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';
import { addUserToCourse, AddUserToCourseBody, CourseCardFragment } from '@/core/api/courses';
import { useMutation } from '@tanstack/react-query';
import { getMyCookie } from '@/utils/getCookie';

const CourseCard = ({
    id,
    name,
    description,
    image,
    landingPageUrl,
    isFree,
    isEnrolled
}: CourseCardFragment) => {
    const { t } = useTranslation('course');
    const router = useRouter();
    const { id: userId, isAdmin } = useUserContext();

    const { trackCourseEnrolled, trackCourseOpened } = useAmlitude();
    const { showNotification } = useNotification();
    const addUserToFreeCourse = useMutation({
        mutationFn: (body: AddUserToCourseBody) => addUserToCourse(body),
        onSuccess: ({ addUserToFreeCourse }: { addUserToFreeCourse: { courseId: string; lessonId: string } }) => {
            router.push({
                pathname: `/courses/${addUserToFreeCourse.courseId}/${addUserToFreeCourse.lessonId}`
            });

            trackCourseEnrolled({ courseId: id, courseName: name });
        },
        onError: () => {
            showNotification({
                variant: 'error',
                title: t('ENROLLMENT_ERROR_TITLE'),
                description: t('ENROLLMENT_ERROR_DESCRIPTION')
            });
        }
    });

    const [savedLessonId, setSavedLessonId] = useState<string | null>(null);


    useEffect(() => {
        setSavedLessonId(getMyCookie(`${id}`) || null);
    }, [id]);

    const getCourseLessonLink = () => {
        if (savedLessonId) {
            return `/courses/${id}/${savedLessonId}`;
        }

        return `/courses/${id}`;
    };

    const courseLandingUrl = landingPageUrl || '/';
    const courseLessonLink = getCourseLessonLink();
    const courseLink = isAdmin ? courseLessonLink : isEnrolled ? courseLessonLink : courseLandingUrl;

    const handleCourseEnrollmentClick = () => {
        addUserToFreeCourse.mutate({
            courseId: id,
            userId: userId || ''
        });
    };

    const handleCourseContinueClick = () => {
        trackCourseOpened({ courseId: id, courseName: name });
    };


    const cardUi = (
        <CourseCardUi
            title={name}
            description={description}
            thumbnail={image}
            isEnrolled={isEnrolled as boolean}
            isFree={isFree}
        />
    );

    if (isFree && !isEnrolled) {
        return (
            <div onClick={handleCourseEnrollmentClick}>
                {cardUi}
            </div>
        );
    }

    return (
        <Link href={courseLink} onClick={handleCourseContinueClick} passHref={!isEnrolled} target={isEnrolled ? '_self' : '_blank'}>
            {cardUi}
        </Link>
    );
};

export default CourseCard;