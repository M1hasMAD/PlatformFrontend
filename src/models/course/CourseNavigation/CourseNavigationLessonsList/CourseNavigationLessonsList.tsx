import React from 'react';

import { useAppStateContext } from '@/core/AppStateProvider';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { Drop } from '@/ui/DragAndDrop';
import CourseNavigationLessonItem from '../CourseNavigationLessonItem';
import Button from '@/ui/Button';

import styles from './styles.module.css';
import { useMutation } from '@tanstack/react-query';
import { addLesson } from '@/core/api/lessons';

type Props = {
    lessonsList: Array<any>; // @todo: fix type
    moduleId: string;
    moduleIndex: number;
    currentLessonId?: string;
    currentCourseId: string;
    streamId?: string;
};

const CourseNavigationLessonsList = ({ lessonsList, moduleId, moduleIndex, currentLessonId, currentCourseId, streamId }: Props) => {
    const { isEditMode } = useAppStateContext();
    const { handleCompleted } = useLessonUpdateCompleted(streamId);
    // const [addItem] = useMutation(ADD_LESSON, { ...handleCompleted });
    const addItemMutation = useMutation({
        mutationFn: (body: any) => addLesson(body),
        ...handleCompleted,
    });


    const handleLessonAdd = () => {
        addItemMutation.mutate({
            courseId: currentCourseId,
            name: 'Untitled lesson',
            moduleId: moduleId,
        });
    };

    if (isEditMode && !lessonsList.length) {
        return (
            <Button text="Добавить урок" onClick={handleLessonAdd} variant="secondary" size="small" startIcon="plus" className={styles.buttonAddLessonPosition} />
        );
    }

    return (
        <Drop key={moduleId} id={moduleId} type={`${moduleId}-droppable-lesson`}>
            {lessonsList.map((lesson, lessonIndex) => (
                <CourseNavigationLessonItem
                    key={`${lesson.id}-${lessonIndex}`}
                    moduleId={moduleId}
                    moduleIndex={moduleIndex}
                    lessonId={lesson.id}
                    lessonIndex={lessonIndex}
                    lessonName={lesson.name}
                    lessonDescription={lesson.description}
                    lessonStatus={lesson.lessonStatus}
                    isLessonPublished={lesson.isPublished}
                    currentLessonId={currentLessonId}
                    currentCourseId={currentCourseId}
                    streamId={streamId}
                />
            ))}
        </Drop>
    );
};

export default CourseNavigationLessonsList;