import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import useIsBrowserCheck from '@/utils/useIsInBrowserCheck';
import { useTheme } from '@/core/theme/ThemeProvider';
import { THEMES } from '@/core/theme/themes';
import KinescopePlayer from '@kinescope/react-kinescope-player';
import { useMediaQuery } from 'react-responsive';

type Props = {
    url: string;
    onStart?: () => void;
    onAlmostPlayed?: () => void;
};

const VideoPlayer = ({ url, onStart, onAlmostPlayed }: Props) => {
    const isTablet = useMediaQuery({ query: '(max-width: 767px)' });
    const isMobile = useMediaQuery({ query: '(max-width: 1023px)' });
    const { theme } = useTheme();
    const isInBrowser = useIsBrowserCheck();
    const [isAlmostPlayed, setIsAlmostPlayed] = useState<boolean>(false);

    if (!isInBrowser) {
        return null;
    }

    const handleProgress = (progress: any) => {
        if (onAlmostPlayed && !isAlmostPlayed && progress.played >= 0.7) {
            setIsAlmostPlayed(true);
            onAlmostPlayed();
        }
    };

    const isKinescopeVideo = url.includes('kinescope.io');

    const extractKinescopeVideoId = (url: any) => {
        const regex = /kinescope\.io\/(.+)/;
        const match = url.match(regex);
        return match ? match[1] : null;
    };

    const videoId = isKinescopeVideo ? extractKinescopeVideoId(url) : null;

    const videoHeight = isTablet
        ? '380px'
        : isMobile
            ? '250px'
            : '570px';

    return isKinescopeVideo && videoId ? (
        <KinescopePlayer
            videoId={videoId}
            onPlay={onStart}
            onProgress={handleProgress}
            width="100%"
            height={videoHeight} />
    ) : (
        <ReactPlayer
            controls={true}
            url={url}
            width="100%"
            height="auto"
            config={{
                youtube: {
                    embedOptions: {
                        height: videoHeight
                    }
                },
                vimeo: {
                    playerOptions: {
                        responsive: true,
                        colors: ['000000', '00ADEF', 'FFFFFF', `${theme === THEMES.dark ? '18171a' : 'FAFAFA'}`]
                    }
                }
            }}
            onStart={onStart}
            onProgress={handleProgress}
        />
    );
};

export default VideoPlayer;