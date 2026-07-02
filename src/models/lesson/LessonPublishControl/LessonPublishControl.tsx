import React from 'react';
import { useTranslation } from 'next-i18next';
import { useMutation } from '@tanstack/react-query';

import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import PanelButton from '@/admin/PanelButton';
import { updateLessonPublishing } from '@/core/api/lessons';

type Props = {
    lessonId: string;
    isPublished: boolean;
    streamId?: string;
    moduleId: string;
};


const LessonPublishControl = ({ lessonId, isPublished, streamId, moduleId }: Props) => {
    const { t } = useTranslation('lesson');
    const { handleCompleted } = useLessonUpdateCompleted(streamId);

    const handleLessonPublish = useMutation({
        mutationFn: (body: any) => updateLessonPublishing(body),
        ...handleCompleted
    });

    const handleClick = () => {
        handleLessonPublish.mutate({
            lessonId: lessonId,
            actionType: isPublished ? 'Unpublish' : 'Publish',
            streamId: streamId,
            moduleId: moduleId
        });
    };

    return (
        <PanelButton
            title={isPublished ? t('LESSON_UNPUBLISH_BTN_TITLE') : t('LESSON_PUBLISH_BTN_TITLE')}
            variant={isPublished ? 'yeySlash' : 'yey'}
            onClick={handleClick}
        />
    );
};

export default LessonPublishControl;

