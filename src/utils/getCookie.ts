import { GetServerSidePropsContext } from 'next';
import { getCookie } from './cookies';

export const getMyCookie = (key: string, ctx?: GetServerSidePropsContext) => {
    if (ctx) {
        return ctx?.req.cookies?.[key];
    }

    return getCookie(key);
};