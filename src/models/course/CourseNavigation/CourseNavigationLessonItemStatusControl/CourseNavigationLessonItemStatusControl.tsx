import React, { useState, useEffect, useContext } from 'react';
import classNames from 'classnames';

import styles from './styles.module.css';
import { FireworksContext } from '@/core/FireworksContext';
import { updateCurrentLessonProgress } from '@/core/api/lessons';
import { useMutation } from '@tanstack/react-query';

export enum LessonStatus {
    Done = 'Done',
    InProgress = 'InProgress',
    Todo = 'Todo'
}

const getNextLessonStatus = (currentStatus: LessonStatus): LessonStatus => {
    const statusValues: Array<LessonStatus> = Object.values(LessonStatus);
    const currentIndex: number = statusValues.findIndex(status => status === currentStatus);

    if (currentIndex === 0) {
        return statusValues[statusValues.length - 1];
    }

    return statusValues[currentIndex - 1];
};

type Props = {
    lessonId: string;
    status: LessonStatus;
};

const CourseNavigationLessonItemStatusControl = ({ lessonId, status }: Props) => {
    const [reqStatus, setReqStatus] = useState<LessonStatus>(LessonStatus.Todo);
    const [currerntStatus, setCurrerntStatus] = useState<LessonStatus>(LessonStatus.Todo);
    const { toggleFireworks } = useContext(FireworksContext);

    const updateLessonProgress = useMutation({
        mutationFn: (body: any) => updateCurrentLessonProgress(body),
        onSuccess: () => setCurrerntStatus(reqStatus)
    });

    const handleClick = () => {
        const computedStatus = getNextLessonStatus(currerntStatus);
        setReqStatus(computedStatus);
        computedStatus === LessonStatus.Done && toggleFireworks();
        console.log(status, getNextLessonStatus(currerntStatus));
        updateLessonProgress.mutate({
            lessonId: lessonId,
            lessonStatus: computedStatus
        });
    };

    useEffect(() => {
        setCurrerntStatus(status);
    }, [status]);

    return (
        <button
            onClick={handleClick}
            className={
                classNames(styles.statusHandler, {
                    [styles['inProgress']]: currerntStatus === LessonStatus.InProgress,
                    [styles['done']]: currerntStatus === LessonStatus.Done
                })
            }
        />
    );
};

export default CourseNavigationLessonItemStatusControl;
