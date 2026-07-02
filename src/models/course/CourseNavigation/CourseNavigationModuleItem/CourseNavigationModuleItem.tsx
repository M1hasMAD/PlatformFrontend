import React, { useState, useEffect } from 'react';
import { useMediaQuery } from 'react-responsive';
import { useMutation } from '@tanstack/react-query';

import Accordion from '@/ui/Accordion';
import Text from '@/ui/Text';
import InputAutosize from '@/ui/InputAutosize';
import ConditionalWrapper from '@/utils/ConditionalWrapper';
import CourseNavigationItemAdminWrap from '../CourseNavigationItemAdminWrap';
import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { useAppStateContext } from '@/core/AppStateProvider';
import ClickOutside from '@/utils/ClickOutside';
import { addModule, deleteModule, updateModule } from '@/core/api/courses';
import PanelButton from '@/admin/PanelButton';
import { updateModulePublishing } from '@/core/api/lessons';
import { useTranslation } from 'react-i18next';

type Props = {
    id: string;
    index: number;
    name: string;
    description?: string | null;
    courseId: string;
    isExpanded: boolean;
    children: React.ReactNode;
    onChange: () => void;
    streamId?: string;
    lessonsList: Array<any>; // @todo: fix type
};

// @todo: single handlers for modules and lessons insde hook
const CourseNavigationModuleItem = ({ id, index, name, description, courseId, isExpanded, children, onChange, streamId, lessonsList }: Props) => {
    const { t } = useTranslation('admin');
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
    const { isEditMode } = useAppStateContext();
    const { handleCompleted } = useLessonUpdateCompleted(streamId);
    const [currentName, setCurrentName] = useState<string>('');
    const [currentDescription, setCurrentDescription] = useState<string>('');
    const [isEditingState, setIsEditingState] = useState<boolean>(false);

    const handleLessonPublish = useMutation({
        mutationFn: (body: any) => updateModulePublishing(body),
        ...handleCompleted
    });

    const isPublished = lessonsList.every((lesson: any) => lesson.isPublished);

    const handleChangeStatusModule = () => {
        handleLessonPublish.mutate({
            actionType: isPublished ? 'Unpublish' : 'Publish',
            streamId: streamId,
            moduleId: id
        });
    };

    const addItem = useMutation({
        mutationFn: (body: any) => addModule(body),
        ...handleCompleted,
    });
    const deleteItem = useMutation({
        mutationFn: (body: any) => deleteModule(body),
        ...handleCompleted,
    });

    const updateName = useMutation({
        mutationFn: (body: any) => updateModule(body),
        ...handleCompleted,
    });

    useEffect(() => {
        setCurrentName(name);
    }, [name]);

    useEffect(() => {
        if (description) {
            setCurrentDescription(description);
        }
    }, [description]);

    const handleNameChange = (value: string) => {
        setCurrentName(value);
    };

    const handleDescriptionChange = (value: string) => {
        setCurrentDescription(value);
    };

    const handleAdd = () => {
        addItem.mutate({
            courseId: courseId,
            name: 'Untitled module',
            position: {
                relativeEntityId: id,
                type: 'AFTER',
            }
        });
    };

    const handleEdit = () => {
        setIsEditingState(true);
    };

    const handleRemove = () => {
        deleteItem.mutate({
            moduleId: id,
            courseId: courseId
        });
    };

    const HandleAccordionStateChange = () => {
        if (!isEditingState) {
            onChange();
        }
    };

    const handleClickOutside = () => {
        setIsEditingState(false);
        if (currentName !== name || currentDescription !== description) {
            updateName.mutate({
                id: id,
                courseId: courseId,
                name: currentName,
                description: currentDescription
            });
        }
    };
    const vatiant = isMobile ? 'subtitleBig' : 'subtitleMedium';

    return (
        <ConditionalWrapper
            condition={isEditMode && !isExpanded}
            wrapper={(children) => (
                <CourseNavigationItemAdminWrap
                    id={`module-${id}`}
                    index={index}
                    isActive={isExpanded}
                    onAddClick={handleAdd}
                    onEditClick={handleEdit}
                    onRemoveClick={handleRemove}
                    popoverChildren={
                        <PanelButton
                            title={isPublished ? t('UNPUBLISH_BTN_TITLE') : t('PUBLISH_BTN_TITLE')}
                            variant={isPublished ? 'yeySlash' : 'yey'}
                            onClick={handleChangeStatusModule}
                        />
                    }
                >
                    {children}
                </CourseNavigationItemAdminWrap>
            )}
        >
            <Accordion
                summary={
                    <>
                        {isEditingState ? (
                            <ClickOutside onClickOutside={handleClickOutside}>
                                <InputAutosize
                                    isAutofocused
                                    variant={vatiant}
                                    value={currentName}
                                    onChange={handleNameChange}
                                />
                                <InputAutosize
                                    variant='little'
                                    value={currentDescription}
                                    onChange={handleDescriptionChange}
                                />
                            </ClickOutside>
                        ) : (
                            <div>
                                <Text variant={vatiant}>{currentName}</Text>
                                <Text variant='little' color='secondary'>{currentDescription}</Text>
                            </div>
                        )}
                    </>
                }
                isExpanded={isExpanded}
                onChange={HandleAccordionStateChange}
            >
                {children}
            </Accordion>
        </ConditionalWrapper>
    );
};

export default CourseNavigationModuleItem;