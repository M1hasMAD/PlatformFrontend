/* eslint-disable @typescript-eslint/ban-ts-comment */

import Attaches from '@editorjs/attaches';
import Header from '@editorjs/header';
import Paragraph from '@editorjs/paragraph';
import List from '@editorjs/list';
import ImageTool from '@editorjs/image';
import Embed from '@editorjs/embed';
import LiveStreamTool from '../tools/streamTool/liveStreamTool';
import Code from '@editorjs/code';
import InlineCode from '@editorjs/inline-code';
import AnchorTune from '@/core/editor/tools/anchorTune';
import SpoilerTune from '@/core/editor/tools/spoilerTune';
import SmartLink from '@/core/editor/tools/smartLinkTool';

export const tools: Record<string, any> = {
    anchorTune: AnchorTune,
    spoilerTune: SpoilerTune,
    header: {
        class: Header,
        config: {
            levels: [2, 3, 4],
            defaultLevel: 3
        },
        inlineToolbar: true,
        tunes: ['anchorTune', 'spoilerTune']
    },
    paragraph: {
        class: Paragraph,
        inlineToolbar: true,
        tunes: ['anchorTune', 'spoilerTune']
    },
    list: {
        class: List,
        inlineToolbar: true,
        tunes: ['anchorTune', 'spoilerTune']
    },
    image: {
        class: ImageTool,
        config: {
            endpoints: {
                byFile: process.env.NEXT_PUBLIC_UPLOAD_IMAGE_API_URL,
                byUrl: process.env.NEXT_PUBLIC_UPLOAD_IMAGE_BY_URL_API_URL
            },
            field: 'file'
        },
        inlineToolbar: true,
        tunes: ['anchorTune', 'spoilerTune']
    },
    embed: {
        class: Embed,
        config: {
            services: {
                youtube: true,
                vimeo: true,
                kinescope: {
                    regex: /https?:\/\/kinescope\.io\/([^/?&]*)/,
                    embedUrl: 'https://kinescope.io/embed/<%= remote_id %>',
                    html: `<div style='position: relative; padding-top: 177.78%; width: 100%'>
                    <iframe src='https://kinescope.io/embed/<%= remote_id %>' allow='autoplay; fullscreen; picture-in-picture; encrypted-media;' frameborder='0' allowfullscreen style='position: absolute; width: 100%; height: 100%; top: 0; left: 0;'></iframe>
                  </div>`,
                    height: 320,
                    width: 580,
                }
            }
        },
        inlineToolbar: true,
        tunes: ['anchorTune']
    },
    liveStream: {
        class: LiveStreamTool,
    },
    code: {
        class: Code,
        inlineToolbar: true,
        tunes: ['anchorTune', 'spoilerTune']
    },
    inlineCode: {
        class: InlineCode,
    },
    link: {
        class: SmartLink,
    },
    attaches: {
        class: Attaches,
        config: {
            endpoint: process.env.NEXT_PUBLIC_UPLOAD_FILE_API_URL
        },
        inlineToolbar: true,
        tunes: ['anchorTune']
    }
};
