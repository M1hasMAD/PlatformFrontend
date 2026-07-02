import React, { useEffect, useState } from 'react';

import Editor from '@/core/editor/Editor/Editor';
import { EditorDataType } from '@/core/editor/types';
import EditorContent from '@/core/editor/EditorContent/EditorContent';
import { useAppStateContext } from '@/core/AppStateProvider';
import useHandleLessonContent from '../useHandleLessonContent';
import { ContentType } from '@/core/api/lessons';

type Props = {
    type: ContentType;
    lessonId: string;
    contentId?: string;
    data?: string;
    courseId: string;
    onLessonStartLearning?: () => void;
    onLessonEndLearning?: () => void;
}

const LessonContent = ({ type, lessonId, contentId, data, onLessonStartLearning, onLessonEndLearning, courseId }: Props) => {
    const [firstVideoBlockId, setFirstVideoBlockId] = useState<string | null>();
    const [lastVideoBlockId, setLastVideoBlockId] = useState<string | null>();
    const { isEditMode } = useAppStateContext();
    const { saveChanges } = useHandleLessonContent({
        type: type,
        lessonId: lessonId,
        contentId: contentId,
        isContentAlreadyExists: !!data,
        courseId: courseId
    });
    const parsedData = data ? JSON.parse(data) : null;

    const handleChange = (updatedData: EditorDataType) => {
        saveChanges(updatedData);
    };

    useEffect(() => {
        if (parsedData && parsedData.blocks.length) {
            const blocks = parsedData.blocks.filter((block: any) => block.type === 'embed');
            if (blocks.length) {
                setFirstVideoBlockId(blocks[0].id);
                setLastVideoBlockId(blocks[blocks.length - 1].id);
            }
        }
    }, [lessonId, parsedData]);

    const handleOnVideoStart = (blockId: string) => {
        if (onLessonStartLearning && firstVideoBlockId && blockId === firstVideoBlockId) {
            onLessonStartLearning();
        }
    };

    const handleOnVideoEnd = (blockId: string) => {
        if (onLessonEndLearning && lastVideoBlockId && blockId === lastVideoBlockId) {
            onLessonEndLearning();
        }
    };

    if (!data && !isEditMode) {
        return null;
    }

    if (isEditMode) {
        return (
            <Editor key={contentId} data={parsedData} onEditorChange={handleChange} />
        );
    }

    return (
        <EditorContent
            blocks={parsedData.blocks}
            onVideoPlayerStart={handleOnVideoStart}
            onVideoAlmostPlayed={handleOnVideoEnd}
        />
    );
};

export default LessonContent;