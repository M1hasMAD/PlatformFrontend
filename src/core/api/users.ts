import { User } from '@/models/currentUser/CurrentUserProvider/CurrentUserProvider';
import { getToken } from '@/utils/getToken';
import axios from 'axios';
import { GetServerSidePropsContext } from 'next';

export const fetchUser = async (ctx?: GetServerSidePropsContext) => {
    const token = getToken(ctx);

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.get(process.env.NEXT_PUBLIC_REST_API_URL + '/users/me', {
        headers: {
            Authorization: `Bearer ${token}`
        },
    });

    return response.data as User;
};