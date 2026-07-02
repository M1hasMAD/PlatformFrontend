import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { useBrand } from '@/core/brand/BrandProvider';
import SocialsLayout from '../SocialsLayout/SocialsLayout';

export const SOCIALS_DATA = {
    faang: [
        { name: 'youtube', href: 'https://www.youtube.com/@faang-school', icon: '/faang/images/socials/youtube.svg' },
        { name: 'instagram', href: 'https://www.instagram.com/faang.school/', icon: '/faang/images/socials/instagram.svg' },
        { name: 'telegram', href: 'https://t.me/+fgoLmBk0B1EyODk0', icon: '/faang/images/socials/telegram.svg' },
        { name: 'website', href: 'https://www.faang.school/', icon: '/faang/images/socials/website.svg' },
    ],
    geeks: [
        { name: 'youtube', href: 'https://www.youtube.com/@GamedevPunks/streams', icon: '/geeks/images/socials/youtube.svg' },
        { name: 'instagram', href: 'https://www.instagram.com/gamedevpunks/', icon: '/geeks/images/socials/instagram.svg' },
        { name: 'telegram', href: 'https://t.me/gamedev_punks', icon: '/geeks/images/socials/telegram.svg' },
        { name: 'discord', href: 'https://discord.com/invite/Wp2xW47gBD', icon: '/geeks/images/socials/discord.svg' },
    ]
};

const Socials = () => {
    const {brand} = useBrand();

    return (
        <SocialsLayout>
            {SOCIALS_DATA[brand].map((social) =>
                <Link href={social.href} key={social.name} target='_blank'>
                    <Image src={social.icon} alt={social.name} width={22} height={22} />
                </Link>
            ) }
        </SocialsLayout>
    );
};

export default Socials;
