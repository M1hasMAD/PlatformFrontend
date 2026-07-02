import {type ListStyleType} from '@/ui/List/types';
import {type HeadingLevelType} from '@/ui/Heading/types';

export const EDITOR_BLOCKS = {
    header: 'header',
    paragraph: 'paragraph',
    list: 'list',
    image: 'image',
    embed: 'embed',
    liveStream: 'liveStream',
    code: 'code',
    attaches: 'attaches'
} as const;

export const EDITOR_EMBED_SERVICE = {
    youtube: 'youtube'
} as const;

type TunesType = {
    anchorTune: {
        anchor: string;
    };
    spoilerTune: {
        isSpoiler: boolean;
    };
};

type HeadingContentBlockType = {
    type: typeof EDITOR_BLOCKS.header;
    id: string;
    data: {
        level: HeadingLevelType;
        text: string;
    };
    tunes?: TunesType;
};

type ParagraphContentBlockType = {
    type: typeof EDITOR_BLOCKS.paragraph;
    id: string;
    data: {
        text: string;
    };
    tunes?: TunesType;
};

type ImageContentBlockType = {
    type: typeof EDITOR_BLOCKS.image;
    id: string;
    data: {
        file: {
            url: string;
        }
        caption: string;
        stretched: boolean;
        withBackground: boolean;
        withBorder: boolean;
    };
    tunes?: TunesType;
};

type ListContentBlockType = {
    type: typeof EDITOR_BLOCKS.list;
    id: string;
    data: {
        style: ListStyleType;
        items: Array<string>;
    };
    tunes?: TunesType
};

type EditorServiceType = keyof typeof EDITOR_EMBED_SERVICE;

type EmbedContentBlockType = {
    type: typeof EDITOR_BLOCKS.embed;
    id: string;
    data: {
        service: EditorServiceType;
        embed: string;
        source: string;
        caption: string;
        height: number;
        width: number;
    };
    tunes?: TunesType
};

type LiveStreamBlockType = {
    type: typeof EDITOR_BLOCKS.liveStream;
    id: string;
    data: {
        title: string,
        url: string,
        date: string;
        zoneId: string;
        alias: string;
    },
    tunes?: TunesType
};

type CodeContentBlockType = {
    type: typeof EDITOR_BLOCKS.code;
    id: string;
    data: {
       code: string;
    };
    tunes?: TunesType
};


type AttachesContentBlockType = {
    type: typeof EDITOR_BLOCKS.attaches;
    id: string;
    data: {
        file: {
            url: string;
            size: number;
            name: string;
            extension: string;
        };
        title: string;
    };
    tunes?: TunesType
};


export type EditorContentBlockType =
    HeadingContentBlockType |
    ParagraphContentBlockType |
    ImageContentBlockType |
    ListContentBlockType |
    EmbedContentBlockType |
    LiveStreamBlockType |
    CodeContentBlockType |
    AttachesContentBlockType;

export type EditorContentBlocksType = Array<EditorContentBlockType>;

export type EditorDataType = {
    blocks: EditorContentBlocksType;
    version?: string;
} | null;
