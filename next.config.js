/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable no-undef */

const { i18n } = require('./next-i18next.config');

/** @type {import('next').NextConfig} */

const nextConfig = {
    output: 'standalone',
    reactStrictMode: true,
    i18n: {
        ...i18n,
        localeDetection: false,
    },
    webpack: config => {
        config.module.rules.push({
            test: /\.svg$/,
            use: [
                {
                    loader: '@svgr/webpack'
                },
                {
                    loader: 'file-loader',
                    options: {
                        name: 'static/[path][name].[ext]'
                    }
                }
            ],
            type: 'javascript/auto',
            issuer: {
                and: [/\.(ts|tsx|js|jsx|md|mdx)$/]
            }
        });
  
        return config;
    }
};
  
module.exports = nextConfig;