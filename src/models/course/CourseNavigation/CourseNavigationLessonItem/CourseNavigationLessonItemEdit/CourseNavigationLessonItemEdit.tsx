import React, { useState, useEffect } from 'react';

import CourseNavigationLessonItemLayout from '@/models/course/ui/CourseNavigationLessonItemLayout';
import InputAutosize from '@/ui/InputAutosize';
import ClickOutside from '@/utils/ClickOutside';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { useMutation } from '@tanstack/react-query';
import { updateLesson } from '@/core/api/lessons';

type Props = {
    name: string;
    description?: string;
    courseId: string;
    lessonId: string;
    isActive: boolean;
    onEditingEnded: () => void;
    isPublished: boolean;
};

const CourseNavigationLessonItemEdit = ({ name, description, courseId, lessonId, isActive, onEditingEnded, isPublished }: Props) => {
    const [nameValue, setNameValue] = useState<string>('');
    const [descriptionValue, setDescriptionValue] = useState<string>('');

    const { handleCompleted } = useLessonUpdateCompleted(undefined);

    const { mutate: updateNavLesson, data } = useMutation({
        mutationFn: (body: any) => updateLesson(body),
        ...handleCompleted,
    });

    if (data) {
        setTimeout(() => {
            onEditingEnded();
        }, 100);
    }

    useEffect(() => {
        setNameValue(name);
    }, [name]);

    useEffect(() => {
        if (description) {
            setDescriptionValue(description);
        }
    }, [description]);

    const handleNameChange = (value: string) => {
        setNameValue(value);
    }; updateLesson;

    const handleDescriptionChange = (value: string) => {
        setDescriptionValue(value);
    };

    const handleClickOutside = () => {
        if (nameValue !== name || descriptionValue !== description) {

            updateNavLesson({
                lessonId: lessonId,
                courseId: courseId,
                name: nameValue,
                description: descriptionValue
            });
        } else {
            onEditingEnded();
        }
    };

    return (
        <ClickOutside onClickOutside={handleClickOutside}>
            <CourseNavigationLessonItemLayout isActive={isActive} isPublished={isPublished}>
                <InputAutosize
                    isAutofocused
                    variant='bodyMedium'
                    value={nameValue}
                    onChange={handleNameChange}
                />
                <InputAutosize
                    variant='little'
                    value={descriptionValue}
                    onChange={handleDescriptionChange}
                />
            </CourseNavigationLessonItemLayout>
        </ClickOutside>
    );
};

export default CourseNavigationLessonItemEdit;