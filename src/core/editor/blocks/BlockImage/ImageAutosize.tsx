/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';

import styles from './styles.module.css';

type Props = {
    src: string;
    alt: string;
};

const ImageAutosize = ({ src, alt }: Props) => {
    const [isHorizontal, setIsHorizontal] = useState<boolean>(false);
   
    useEffect(() => {
        const img = new Image();
        img.src = src;

        img.onload = () => {
            if (img.width >= img.height) {
                setIsHorizontal(true);
            }
        };
    }, [src]);

    if (isHorizontal) {
        return <img src={src} alt={alt} className={styles.horizontalImage} />;
    }
    return (
        <div className={styles.verticalImage}>
            <img src={src} alt={alt} />
        </div>
    );
};

export default ImageAutosize;
