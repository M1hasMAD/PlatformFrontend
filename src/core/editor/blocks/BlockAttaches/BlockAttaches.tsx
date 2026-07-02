import React from 'react';
import Link from 'next/link';

import Icon from '@/ui/Icon';
import Text, {TEXT_VARIANTS} from '@/ui/Text';

import styles from './styles.module.css';

type Props = {
    title?: string;
    name: string;
    url: string;
    extension: string;
};

const BlockAttaches = ({ title, name, url, extension }: Props) => {
    return (
        <Link href={url} className={styles.attaches}>
            {extension ? (
                <div className={styles.fileExtension}>{extension}</div>
            ) : (
                <Icon name='file' size='small' className={styles.fileIcon} />
            )}
            <Text variant={TEXT_VARIANTS.subtitleBig} className={styles.fileName}>{title?.length ? title : name}</Text>
            <div className={styles.downloadIconWrap}>
                <Icon name='download' size='extraSmall' />
            </div>
        </Link>
    );
};

export default BlockAttaches;