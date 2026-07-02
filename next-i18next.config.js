/* eslint-disable no-undef */

module.exports = {
    i18n: {
        defaultLocale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE,
        locales: ['ru', 'en'],
    },
    localePath: `./public/${process.env.NEXT_PUBLIC_BRAND_ALIAS}/locales`,
};
