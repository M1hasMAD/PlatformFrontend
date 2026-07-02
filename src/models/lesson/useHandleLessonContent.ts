import { useMutation } from '@tanstack/react-query';

import { debounce } from '@/utils/debounce';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { addLessonContentApi, updateLessonContentApi } from '@/core/api/lessons';


type Props = {
    type: any;
    lessonId: string;
    contentId?: string;
    isContentAlreadyExists: boolean;
    courseId: string;
};

const useHandleLessonContent = ({ type, lessonId, contentId, isContentAlreadyExists, courseId }: Props) => {
    //убрать рефетч навигации тут
    const { handleCompleted } = useLessonUpdateCompleted(undefined, true);

    const addLessonContent = useMutation({
        mutationFn: (body: any) => addLessonContentApi(lessonId, body),
        ...handleCompleted,
    });


    const updateLessonContent = useMutation({
        mutationFn: (body: any) => updateLessonContentApi(lessonId, body),
        ...handleCompleted,
    });

    const saveChanges = debounce((value: any) => {
        if (isContentAlreadyExists) {
            updateLessonContent.mutate({
                contentId: contentId,
                data: JSON.stringify(value),
                lessonId: lessonId,
                courseId: courseId,
                type: type
            });
        } else {
            addLessonContent.mutate({
                data: JSON.stringify(value),
                lessonId: lessonId,
                type: type
            });
        }
    }, 1800);

    return { saveChanges };
};

export default useHandleLessonContent;