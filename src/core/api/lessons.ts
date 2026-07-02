import { getToken } from '@/utils/getToken';
import axios from 'axios';
import { GetServerSidePropsContext } from 'next';

export const addLesson = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + '/lessons', body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const deleteLesson = async (lessonId: string) => {
    const token = getToken();
    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.delete(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${lessonId}`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};


export const updateLesson = async (body: any) => {
    const token = getToken();
    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${body.lessonId}`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const addLessonContentApi = async (lessonId: string, body: any) => {
    const token = getToken();
    if (!token) {
        throw new Error('Token not found');
    }
    //500
    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${lessonId}/content`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateLessonContentApi = async (lessonId: string, body: any) => {
    const token = getToken();
    if (!token) {
        throw new Error('Token not found');
    }

    //500
    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${lessonId}/content/${body.contentId}`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateLessonPublishing = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${body.lessonId}/status`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const updateModulePublishing = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/modules/${body.moduleId}/status`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export enum ContentType {
    Homework = 'Homework',
    Materials = 'Materials',
    Overview = 'Overview'
}

export type LessonFragment = {
    id: string,
    name: string,
    description?: string | null,
    courseId: string,
    nextLessonId?: string | null,
    courseName: string,
    contents: Array<{ id: string, data: string, typeId: ContentType }>
};

export const fetchLessonInfo = async (lessonId: string, ctx?: GetServerSidePropsContext) => {
    if (lessonId === '') return;
    const token = getToken(ctx);

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.get(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${lessonId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data as LessonFragment;
};


export const updateCurrentLessonProgress = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + `/lessons/${body.lessonId}/user-progress`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};
