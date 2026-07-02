import React from 'react';

import VideoPlayer from '@/ui/VideoPlayer';
import Caption from '../components/Caption';

import styles from './styles.module.css';

type Props = {
    url: string;
    caption: string;
    onStart?: () => void;
    onAlmostPlayed?: () => void;
};

const BlockVideoPlayer = ({ url, caption, onStart, onAlmostPlayed }: Props) => {
    return (
        <div className={styles.blockVideoPlayer}>
            <VideoPlayer url={url} onStart={onStart} onAlmostPlayed={onAlmostPlayed} />
            <Caption caption={caption} />
        </div>
    );
};

export default BlockVideoPlayer;
