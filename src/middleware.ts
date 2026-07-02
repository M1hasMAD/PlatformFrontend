import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
    const hasToken = req.cookies.has(process.env.NEXT_PUBLIC_TOKEN_COOKIE_KEY as string);
    const isAuthRoute = req.nextUrl.pathname.includes('/auth');
    const isRegisterRoute = req.nextUrl.pathname.includes('/register');
    const isNoAccessRoute = req.nextUrl.pathname.includes('/no-access');
    const isErrorPageRoute = req.nextUrl.pathname.includes('/500') || req.nextUrl.pathname.includes('/404');

    if (isErrorPageRoute) {
        return NextResponse.next();
    }

    if (isRegisterRoute) {
        return NextResponse.next();
    }

    if (hasToken && isAuthRoute) {
        return NextResponse.redirect(new URL('/', req.url));
    }

    if (!hasToken && !isAuthRoute) {
        if (isNoAccessRoute) {
            return NextResponse.redirect(new URL('/auth', req.url));
        }

        return NextResponse.redirect(new URL(`/auth?redirect_url=${req.nextUrl.pathname}`, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/images|_next/faang|_next/geeks|icons|favicon|images|faang|geeks|favicon.ico).*)', '/'],
};