import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import { useMediaQuery } from 'react-responsive';

import { useAppStateContext } from '@/core/AppStateProvider';
import useAmlitude from '@/lib/amplitude/useAmplitude';
import LessonLayout from '@/models/lesson/ui/LessonLayout';
import LessonHeader from '@/models/lesson/LessonHeader/LessonHeader';
import Tabs from '@/ui/Tabs';
import Button from '@/ui/Button';
import LessonContent from '../LessonContent';
import Text, { TEXT_COLORS, TEXT_VARIANTS } from '@/ui/Text';
import { ContentType, LessonFragment } from '@/core/api/lessons';

type Props = {
    data: LessonFragment;
    navigation: React.ReactNode;
    courseName: string;
};


const Lesson = ({ data, navigation, courseName }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' }); // @todo: move to custom hook
    const { isEditMode } = useAppStateContext();
    const { t } = useTranslation('lesson');
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const { trackStartLesson, trackDoneLesson } = useAmlitude();

    useEffect(() => {
        setActiveTabIndex(0);

        return () => {
            setActiveTabIndex(0);
        };
    }, [data.id]);

    useEffect(() => {
        if (!tabsData[activeTabIndex].isVisible) {
            setActiveTabIndex(0);
        }
    }, [isEditMode]);

    const isTabsVisible: boolean = data.contents.length > 1 || isEditMode;

    const tabsData = useMemo(() => {
        return [
            {
                type: ContentType.Overview,
                title: t('LESSON_OVERVIEW_TAB_TITLE'),
                isVisible: data.contents.some((obj) => obj.typeId === ContentType.Overview),
                content: data.contents.find((obj) => obj.typeId === ContentType.Overview),
            },
            {
                type: ContentType.Homework,
                title: t(isMobile ? 'LESSON_HOMEWORK_TAB_TITLE_MOBILE' : 'LESSON_HOMEWORK_TAB_TITLE'),
                isVisible: data.contents.some((obj) => obj.typeId === ContentType.Homework),
                content: data.contents.find((obj) => obj.typeId === ContentType.Homework),
            },
            {
                type: ContentType.Materials,
                title: t(isMobile ? 'LESSON_MATERIALS_TAB_TITLE_MOBILE' : 'LESSON_MATERIALS_TAB_TITLE'),
                isVisible: data.contents.some((obj) => obj.typeId === ContentType.Materials),
                content: data.contents.find((obj) => obj.typeId === ContentType.Materials),
            },
        ];
    }, [data]);

    const nextLessonControl = (
        <Button
            size='medium'
            variant='secondary'
            href={`/courses/${data.courseId}/${data.nextLessonId}`}
            text={t('LESSON_NEXT_BTN_TITLE')}
            endIcon='arrowRight'
        />
    );

    const visibleTabs = useMemo(() => tabsData.filter((tab) => tab.isVisible || isEditMode), [tabsData, isEditMode]);

    const handleTabChange = (index: number) => {
        setActiveTabIndex(index);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLessonStartLearning = () => {
        trackStartLesson({ courseName, lessonName: data.name });
    };

    const handleLessonEndLearning = () => {
        trackDoneLesson({ courseName, lessonName: data.name });
    };

    return (
        <LessonLayout
            header={
                <LessonHeader
                    id={data.id}
                    courseId={data.courseId}
                    title={data.name}
                    description={data.description}
                    lessonId={data.id}
                />
            }
            navigation={navigation}
            navigationTitle={courseName}
            tabs={
                isTabsVisible && (
                    <Tabs activeIndex={activeTabIndex} onChange={handleTabChange}>
                        {visibleTabs.map((tab, index) => (
                            <Tabs.Tab index={index} key={index}>
                                <Text variant={TEXT_VARIANTS.little} color={TEXT_COLORS.inherit}> {tab.title} </Text>
                            </Tabs.Tab>
                        ))}
                    </Tabs>
                )
            }
            controls={data.nextLessonId && nextLessonControl}
        >
            {visibleTabs.map((tab, index) => (
                <Tabs.TabContent activeIndex={activeTabIndex} index={index} key={index}>
                    <LessonContent
                        type={tab.type}
                        courseId={data.courseId}
                        contentId={tab.content?.id}
                        lessonId={data.id}
                        data={tab.content?.data}
                        onLessonStartLearning={handleLessonStartLearning}
                        onLessonEndLearning={handleLessonEndLearning}
                    />
                </Tabs.TabContent>
            ))}
        </LessonLayout>
    );
};

export default Lesson;