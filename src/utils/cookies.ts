export const getCookie = (cookieName: string) => {
    const matches = document.cookie.match(
        // eslint-disable-next-line
        new RegExp('(?:^|; )' + cookieName.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)'),
    );
    return matches ? decodeURIComponent(matches[1]) : undefined;
};

export const setCookie = ({
    name,
    value,
    daysCount = 90,
    isCrossSubDomain = false
}: {
    name: string;
    value: string;
    daysCount?: number;
    isCrossSubDomain?: boolean
}) => {
    const currDate = new Date();
    currDate.setTime(currDate.getTime() + daysCount * 24 * 60 * 60 * 1000);
    const expires = `expires=${currDate.toUTCString()}`;
    if (isCrossSubDomain) {
        const hostArr = window.location.host.split('.');

        if (hostArr.length > 2) {
            hostArr.shift();
            const domain = hostArr.join('.');
            document.cookie = `${name}=${value};${expires};path=/;domain=${domain}`;
        } else {
            const domain = hostArr.join('.');
            document.cookie = `${name}=${value};${expires};path=/;domain=${domain}`;
        }
    } else {
        document.cookie = `${name}=${value};${expires};path=/`;
    }
};

export const removeCookie = (name: string) => {
    setCookie({
        name,
        value: '',
        daysCount: -1,
        isCrossSubDomain: true
    });
};
