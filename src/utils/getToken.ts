import { GetServerSidePropsContext } from 'next';
import { getMyCookie } from './getCookie';

export const getToken = (ctx?: GetServerSidePropsContext) => {
    return getMyCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE_KEY as string, ctx);
};