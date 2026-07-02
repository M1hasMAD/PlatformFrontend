import React from 'react';
import { useMutation } from '@tanstack/react-query';

import { debounce } from '@/utils/debounce';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { useAppStateContext } from '@/core/AppStateProvider';
import LessonHeaderEdit from './LessonHeaderEdit';
import LessonHeaderView from './LessonHeaderView';
import { updateLesson } from '@/core/api/lessons';


type Props = {
    id: string;
    courseId: string;
    title: string;
    description?: string | null;
    lessonId: string;
};

const LessonHeader = ({ id, courseId, title, description, lessonId }: Props) => {
    const { isEditMode } = useAppStateContext();

    const { handleCompleted } = useLessonUpdateCompleted(undefined, true);

    const updateNavLesson = useMutation({
        mutationFn: (body: any) => updateLesson(body),
        ...handleCompleted,
    });

    const debouncedDataSave = debounce(({ title, description }: { title: string; description: string }) => {
        updateNavLesson.mutate({
            courseId: courseId,
            id: id,
            name: title,
            description: description,
            lessonId: lessonId
        });
    }, 1800);

    const handleChange = ({ title, description }: { title: string; description: string }) => {
        debouncedDataSave({ title, description });
    };

    if (isEditMode) {
        return <LessonHeaderEdit title={title} description={description} onDataChange={handleChange} />;
    }

    return <LessonHeaderView title={title} description={description} />;
};

export default LessonHeader;