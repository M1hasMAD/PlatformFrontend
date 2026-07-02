import React from 'react';

import Caption from '../components/Caption';
import ImageAutosize from './ImageAutosize';

import styles from './styles.module.css';

type Props = {
    src: string;
    caption: string;
};

const BlockImage = ({ src, caption }: Props) => {
    return (
        <div className={styles.blockImage}>
            <ImageAutosize src={src} alt="" />
            <Caption caption={caption} />
        </div>
    );
};

export default BlockImage;
