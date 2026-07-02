import React from 'react';

import BlockHeading from '../blocks/BlockHeading';
import BlockParagraph from '../blocks/BlockParagraph';
import BlockImage from '../blocks/BlockImage';
import BlockList from '../blocks/BlockList';
import BlockVideoPlayer from '../blocks/BlockVideoPlayer';
import BlockCode from '../blocks/BlockCode';
import BlockAttaches from '../blocks/BlockAttaches';
import BlockLiveStream from '../blocks/BlockLiveStream';

import { type EditorContentBlockType, EDITOR_BLOCKS } from '../types';
import Spoiler from '@/ui/Spoiler';
import ConditionalWrapper from '@/utils/ConditionalWrapper';
import RichTextParser from '@/utils/RichTextParser';

type Props = {
    block: EditorContentBlockType;
    onVideoPlayerStart?: (blockId: string) => void;
    onVideoAlmostPlayed?: (blockId: string) => void;
}

const EditorContentBlock = ({ block, onVideoPlayerStart, onVideoAlmostPlayed }: Props) => {
    const blockAnchor = block?.tunes?.anchorTune?.anchor || undefined;
    const isBlockSpoiler = block?.tunes?.spoilerTune?.isSpoiler || false;

    const handleBlockVideoOnStart = (blockId: string) => {
        if (onVideoPlayerStart) {
            onVideoPlayerStart(blockId);
        }
    };

    const handleBlockVideoOnAlmostPlayed = (blockId: string) => {
        if (onVideoAlmostPlayed) {
            onVideoAlmostPlayed(blockId);
        }
    };

    const getCurrentBlock = () => {
        switch (block.type) {
        case EDITOR_BLOCKS.header:
            return (
                <BlockHeading level={block.data.level}>
                    <RichTextParser text={block.data.text} />
                </BlockHeading>
            );
        case EDITOR_BLOCKS.paragraph:
            return (
                <BlockParagraph>
                    <RichTextParser text={block.data.text}/>
                </BlockParagraph>
            );
        case EDITOR_BLOCKS.image:
            return (
                <BlockImage src={block.data.file.url} caption={block.data.caption}/>
            );
        case EDITOR_BLOCKS.list:
            return (
                <BlockList style={block.data.style} items={block.data.items} />
            );
        case EDITOR_BLOCKS.liveStream:
            return (
                <BlockLiveStream title={block.data.title} date={block.data.date} url={block.data.url} timezoneId={block.data.zoneId} timezoneAlias={block.data.alias}/>
            );
        case EDITOR_BLOCKS.embed:
            return (
                <BlockVideoPlayer 
                    url={block.data.source} 
                    caption={block.data.caption}
                    onStart={() => handleBlockVideoOnStart(block.id)}
                    onAlmostPlayed={() => handleBlockVideoOnAlmostPlayed(block.id)}
                />
            );
            return null;
        case EDITOR_BLOCKS.code:
            return (
                <BlockCode code={block.data.code} />
            );
        case EDITOR_BLOCKS.attaches:
            return (
                <BlockAttaches 
                    title={block.data.title}
                    name={block.data.file.name}
                    url={block.data.file.url}
                    extension={block.data.file.extension}
                />
            );
        default:
            return null;
        }
    };

    return (
        <ConditionalWrapper
            condition={!!blockAnchor}
            wrapper={(children) => (<div id={blockAnchor}>{children}</div>)}
        >
            <ConditionalWrapper
                condition={isBlockSpoiler}
                wrapper={(children) => (<Spoiler>{children}</Spoiler>)}
            >
                {getCurrentBlock()}
            </ConditionalWrapper>
        </ConditionalWrapper>
    );
};

export default EditorContentBlock;
