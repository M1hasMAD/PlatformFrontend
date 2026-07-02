import { getToken } from '@/utils/getToken';
import axios from 'axios';

export const generatedInvitationLink = async (body: any) => {
    const token = getToken();

    if (!token) {
        throw new Error('Token not found');
    }

    const response = await axios.post(process.env.NEXT_PUBLIC_REST_API_URL + '/invitations', body, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};
