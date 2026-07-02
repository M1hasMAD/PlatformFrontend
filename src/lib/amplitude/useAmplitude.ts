import { useEffect } from 'react';
import * as amplitude from '@amplitude/analytics-browser';

import { useUserContext } from '@/models/currentUser/CurrentUserProvider';

const useAmlitude = () => {
    const {id, email} = useUserContext();

    useEffect(() => {
        if (process.env.NEXT_PUBLIC_AMLITUDE_API_KEY) {
            try {
                amplitude.init(process.env.NEXT_PUBLIC_AMLITUDE_API_KEY);
            } catch(e) {
                console.log('[Amplitude] unable to initialize');
            }
        }
    }, []);

    useEffect(() => {
        if (process.env.NEXT_PUBLIC_AMLITUDE_API_KEY) {
            try {
                const identify = new amplitude.Identify();

                if (email) {
                    identify.set('User Email', email);
                }

                if (id) {
                    identify.set('User Id', id);
                }

                amplitude.identify(identify);
            } catch(e) {
                console.log('[Amplitude] unable to idetify user');
            }
        }
    }, [email, id]);

    const trackStartLesson = ({courseName, lessonName}: {courseName: string; lessonName: string}) => {
        try {
            amplitude.track('Start Lesson', { userId: id, userEmail: email, courseName: courseName, lessonName: lessonName });
        } catch(e) {
            console.log('[Amplitude] unable to track start lesson');
        }
    };

    const trackDoneLesson = ({courseName, lessonName}: {courseName: string; lessonName: string}) => {
        try {
            amplitude.track('Done Lesson', { userId: id, userEmail: email, courseName: courseName, lessonName: lessonName });
        } catch(e) {
            console.log('[Amplitude] unable to track done lesson');
        }
    };

    const trackCourseEnrolled = ({courseId, courseName}: {courseId : string, courseName: string}) => {
        try {
            amplitude.track('Course Enrolled', { userId: id, userEmail: email, courseId: courseId, courseName: courseName });
        } catch(e) {
            console.log('[Amplitude] unable to track course enrollment');
        }
    };

    const trackCourseOpened = ({courseId, courseName}: {courseId : string, courseName: string}) => {
        try {
            amplitude.track('Course Opened', { userId: id, userEmail: email, courseId: courseId, courseName: courseName });
        } catch(e) {
            console.log('[Amplitude] unable to track course open');
        }
    };

    return { trackStartLesson, trackDoneLesson, trackCourseEnrolled, trackCourseOpened };
};

export default useAmlitude;