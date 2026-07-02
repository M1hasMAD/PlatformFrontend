import { getToken } from '@/utils/getToken';
import axios from 'axios';
import { GetServerSidePropsContext } from 'next';

export type ReorderNavigationBody = {
    courseId: string,
    modules: {
        moduleId: string;
        order: number;
        lessons: {
            lessonId: string;
            order: number;
        }[];
    }[]
}
export const reorderNavigationApi = async (body: ReorderNavigationBody) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${body.courseId}/navigation/`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const deleteModule = async (body: {
    moduleId: string,
    courseId: string
}) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.delete(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${body.courseId}/modules/${body.moduleId}`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};


export const updateModule = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.put(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${body.courseId}/modules/${body.id}`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export const addModule = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${body.courseId}/modules`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};


type NavigationModuleLesson = {
    id: string;
    name: string;
    description: string;
    order: number
    created: string;
    updated: string;
    lessonStatus: string;
    isPublished: boolean;
}
type NavigationModule = {
    id: string;
    order: number;
    name: string;
    description: string;
    isPublished: boolean
    lessons: NavigationModuleLesson[],
    created: string;
    updated: string;
}

export type Navigation = {
    id: string;
    description: string;
    name: string;
    image: string;
    created: string;
    updated: string;
    modules: NavigationModule[]
}


export const fetchNavigation = async (courseId: string, streamId?: string | null, ctx?: GetServerSidePropsContext) => {
    if (courseId === '') return;
    const token = getToken(ctx);

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.get(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${courseId}/navigation` + (streamId ? `?streamId=${streamId}` : ''), {
        headers: {
            Authorization: `Bearer ${token}`
        },
        method: 'GET'
    });

    return response.data as Navigation;
};


export type CourseCardFragment = {
    id: string,
    name: string,
    description?: string | null,
    image?: string | null,
    isFree: boolean,
    isEnrolled?: boolean | null,
    landingPageUrl?: string | null,
}

export const fetchCourses = async (ctx?: GetServerSidePropsContext) => {
    const token = getToken(ctx);

    if (!token && !ctx) {
        throw new Error('Token not found');
    }

    const response = await axios.get(process.env.NEXT_PUBLIC_REST_API_URL + '/courses', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        method: 'GET'
    });

    return response.data as CourseCardFragment[];
};

export type Stream = {
    id: string;
    description: string;
    courseId: string;
    startDate: string;
    endDate: string;
    created: string;
    updated: string;
    status: string;
}

export const fetchStreams = async (courseId: string, ctx?: GetServerSidePropsContext) => {
    if (courseId === '') return [];
    const token = getToken(ctx);

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.get(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${courseId}/streams`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        method: 'GET'
    });

    return response.data as Stream[];
};

export type AddUserToCourseBody = {
    userId: string,
    courseId: string
}
export const addUserToCourse = async (body: AddUserToCourseBody) => {
    const token = getToken();
    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + `/courses/${body.courseId}/users/${body.userId}`, body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};