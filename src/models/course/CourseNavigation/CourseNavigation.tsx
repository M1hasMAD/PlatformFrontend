import React, { useEffect, useState, useCallback, useContext } from 'react';
import { useMutation } from '@tanstack/react-query';

import useLessonUpdateCompleted from '@/models/lesson/useLessonUpdateCompleted';
import { DragAndDrop, Drop } from '@/ui/DragAndDrop';
import CourseNavigationModuleItem from './CourseNavigationModuleItem';
import CourseNavigationLessonsList from './CourseNavigationLessonsList';
import MenuContext from '@/core/MenuContext';
import { Navigation, reorderNavigationApi, ReorderNavigationBody } from '@/core/api/courses';

type Props = {
    currentCourseId: string;
    currentLessonId?: string;
    navigation: Navigation;
    streamId?: string;
};

const CourseNavigation = ({ navigation, currentCourseId, currentLessonId, streamId }: Props) => {
    const { isOpen, toggleMenu } = useContext(MenuContext);
    const [navigationState, setNavigationState] = useState<Navigation>();
    const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);

    const { handleCompleted } = useLessonUpdateCompleted(streamId);
    const reorderNavigation = useMutation({
        mutationFn: (body: ReorderNavigationBody) => reorderNavigationApi(body),
        ...handleCompleted,
    });

    useEffect(() => {
        setNavigationState(navigation);
    }, [navigation]);

    useEffect(() => {
        const currentModule = navigation?.modules.find(
            (module) => module.lessons.some(
                (lesson) => lesson.id === currentLessonId
            )
        );

        if (currentModule) {
            setExpandedModuleId(currentModule.id);
            isOpen && toggleMenu();
        }
    }, [currentLessonId]);

    const handleChange = useCallback((id: string) => {
        setExpandedModuleId(id !== expandedModuleId ? id : null);

    }, [expandedModuleId, setExpandedModuleId]);

    const handleDragEnd = ({ type, source, destination }: any) => {
        if (!destination) {
            return; // Item was dropped outside of a valid drop target
        }

        if (source.index !== destination.index && navigationState) {

            const updatedNavigationState = {
                ...navigationState,
                modules: [...navigationState.modules],
            };

            if (type === 'droppable-module') {
                const [draggedModule] = updatedNavigationState.modules.splice(
                    source.index,
                    1
                );

                updatedNavigationState.modules.splice(
                    destination.index,
                    0,
                    draggedModule
                );

                updatedNavigationState.modules = updatedNavigationState.modules.map((module) => {
                    return { ...module, order: updatedNavigationState.modules.indexOf(module) };
                });
            }

            if (type === `${source.droppableId}-droppable-lesson`) {
                const sourceModuleIndex = updatedNavigationState.modules.findIndex(
                    (module) => module.id === source.droppableId
                );

                const sourceModule = {
                    ...updatedNavigationState.modules[sourceModuleIndex],
                    lessons: [...updatedNavigationState.modules[sourceModuleIndex].lessons],
                };

                const [draggedLesson] = sourceModule.lessons.splice(source.index, 1);

                sourceModule.lessons.splice(destination.index, 0, draggedLesson);

                updatedNavigationState.modules[sourceModuleIndex] = sourceModule;

                updatedNavigationState.modules = updatedNavigationState.modules.map(
                    (module, index) => ({
                        ...module,
                        order: index,
                        lessons: module.lessons.map((lesson, lessonIndex) => ({
                            ...lesson,
                            order: lessonIndex,
                        })),
                    })
                );
            }

            setNavigationState(updatedNavigationState);

            const modules = updatedNavigationState.modules.map((module) => {
                return {
                    moduleId: module.id,
                    order: module.order,
                    lessons: module.lessons.map((lesson) => {
                        return {
                            lessonId: lesson.id,
                            order: lesson.order
                        };
                    })
                };
            });

            reorderNavigation.mutate({
                courseId: currentCourseId,
                modules: modules,
            });
        }
    };

    if (!navigation) {
        return null;
    }

    return (
        <DragAndDrop onDragEnd={handleDragEnd}>
            <Drop id="droppableCategory" type="droppable-module">
                {navigationState?.modules.map((module, moduleIndex) => (
                    <CourseNavigationModuleItem
                        lessonsList={module.lessons}
                        streamId={streamId}
                        key={`${module.id}-${moduleIndex}`}
                        id={module.id}
                        index={moduleIndex}
                        name={module.name}
                        description={module.description}
                        courseId={currentCourseId}
                        isExpanded={module.id === expandedModuleId}
                        onChange={() => handleChange(module.id)}
                    >
                        <CourseNavigationLessonsList
                            lessonsList={module.lessons}
                            moduleId={module.id}
                            moduleIndex={moduleIndex}
                            currentLessonId={currentLessonId}
                            currentCourseId={currentCourseId}
                            streamId={streamId}
                        />
                    </CourseNavigationModuleItem>
                ))}
            </Drop>
        </DragAndDrop>
    );
};

export default CourseNavigation;