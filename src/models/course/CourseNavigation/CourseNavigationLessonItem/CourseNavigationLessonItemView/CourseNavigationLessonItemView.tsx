import React from 'react';
import Link from 'next/link';

import CourseNavigationLessonItemLayout from '@/models/course/ui/CourseNavigationLessonItemLayout';
import CourseNavigationLessonItemStatusControl from '@/models/course/CourseNavigation/CourseNavigationLessonItemStatusControl';
import Text from '@/ui/Text';
import { useMediaQuery } from 'react-responsive';
import { LessonStatus } from '../../CourseNavigationLessonItemStatusControl/CourseNavigationLessonItemStatusControl';

type Props = {
    name: string;
    description?: string;
    courseId: string;
    lessonId: string;
    isActive: boolean;
    status?: LessonStatus;
    isPublished: boolean;
};

const CourseNavigationLessonItemView = ({ name, description, courseId, lessonId, isActive, status, isPublished }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
    const variant = isMobile ? 'bodySmall' : 'bodyMedium';

    return (
        <CourseNavigationLessonItemLayout
            isActive={isActive}
            wrapper={(children) => (<Link href={`/courses/${courseId}/${lessonId}`}>{children}</Link>)}
            controls={status && <CourseNavigationLessonItemStatusControl lessonId={lessonId} status={status} />}
            isPublished={isPublished}
        >
            <Text variant={variant} color='inherit' tag='div'>{name}</Text>
            {description && <Text variant='little' color='secondary'>{description}</Text>}
        </CourseNavigationLessonItemLayout>
    );
};

export default CourseNavigationLessonItemView;