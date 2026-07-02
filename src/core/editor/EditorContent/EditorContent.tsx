import React from 'react';

import EditorContentBlock from '../EditorContentBlock';
import { type EditorContentBlocksType } from '../types'; 


type Props = {
    blocks?: EditorContentBlocksType;
    onVideoPlayerStart?: (blockId: string) => void;
    onVideoAlmostPlayed?: (blockId: string) => void;
};

const EditorContent = ({ blocks, onVideoPlayerStart, onVideoAlmostPlayed }: Props) => {
    if (!blocks) {
        return null;
    }

    return (
        <>
            {blocks.map((block, index) => (
                <EditorContentBlock 
                    key={index}
                    block={block}
                    onVideoPlayerStart={onVideoPlayerStart}
                    onVideoAlmostPlayed={onVideoAlmostPlayed}
                />
            ))}
        </>
    );
};

export default EditorContent;