import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { useAppStateContext } from '@/core/AppStateProvider';
import ConditionalWrapper from '@/utils/ConditionalWrapper';
import CourseNavigationItemAdminWrap from '../CourseNavigationItemAdminWrap';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import LessonPublishControl from '@/models/lesson/LessonPublishControl';
import CourseNavigationLessonItemEdit from './CourseNavigationLessonItemEdit';
import CourseNavigationLessonItemView from './CourseNavigationLessonItemView';
import { addLesson, deleteLesson } from '@/core/api/lessons';
import { LessonStatus } from '../CourseNavigationLessonItemStatusControl/CourseNavigationLessonItemStatusControl';


type Props = {
    moduleId: string;
    moduleIndex: number;
    lessonId: string;
    lessonIndex: number;
    lessonName: string;
    lessonDescription?: string;
    lessonStatus?: LessonStatus;
    isLessonPublished: boolean;
    currentLessonId?: string;
    currentCourseId: string;
    streamId?: string;
};

const CourseNavigationLessonItem = ({
    moduleId,
    lessonId,
    lessonIndex,
    lessonName,
    lessonDescription,
    lessonStatus,
    isLessonPublished,
    currentLessonId,
    currentCourseId,
    streamId
}: Props) => {
    const { isEditMode } = useAppStateContext();

    const [isEditingState, setIsEditingState] = useState<boolean>(false);

    const { handleCompleted: handleCompletedQuery } = useLessonUpdateCompleted(streamId);

    const deleteLessonMutation = useMutation({
        mutationFn: (body: any) => deleteLesson(body),
        ...handleCompletedQuery,
    });
    const addItemMutation = useMutation({
        mutationFn: (body: any) => addLesson(body),
        ...handleCompletedQuery,
    });


    const handleLessonAdd = () => {

        addItemMutation.mutate({
            courseId: currentCourseId,
            name: 'Untitled lesson',
            moduleId: moduleId,
            position: {
                relativeEntityId: lessonId,
                type: 'AFTER',
            }
        });
    };

    const handleLessonEdit = () => {
        setIsEditingState(true);
    };

    const handleLessonRemove = () => {
        deleteLessonMutation.mutate(lessonId);
    };

    const handleEditingEnded = () => {
        setIsEditingState(false);
    };

    return (
        <ConditionalWrapper
            condition={isEditMode}
            wrapper={(children) => (
                <CourseNavigationItemAdminWrap
                    id={`lesson-${lessonId}`}
                    index={lessonIndex}
                    isActive={currentLessonId === lessonId}
                    onAddClick={handleLessonAdd}
                    onEditClick={handleLessonEdit}
                    onRemoveClick={handleLessonRemove}
                    popoverChildren={
                        <LessonPublishControl lessonId={lessonId} isPublished={isLessonPublished} streamId={streamId} moduleId={moduleId} />
                    }
                >
                    {children}
                </CourseNavigationItemAdminWrap>
            )}
        >
            {isEditingState ? (
                <CourseNavigationLessonItemEdit
                    name={lessonName}
                    description={lessonDescription}
                    courseId={currentCourseId}
                    lessonId={lessonId}
                    isActive={currentLessonId === lessonId}
                    onEditingEnded={handleEditingEnded}
                    isPublished={isLessonPublished}
                />
            ) : (
                <CourseNavigationLessonItemView
                    name={lessonName}
                    description={lessonDescription}
                    courseId={currentCourseId}
                    lessonId={lessonId}
                    isActive={currentLessonId === lessonId}
                    status={lessonStatus}
                    isPublished={isLessonPublished}
                />
            )}
        </ConditionalWrapper>
    );
};

export default CourseNavigationLessonItem;