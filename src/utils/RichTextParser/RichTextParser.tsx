/* eslint-disable no-useless-escape */
import React from 'react';

const isRichTextParser = (text: string): boolean => {
    // regular expression to check if string contains <a> <b> <i> or <code> tags
    const regex = /<a\b[^>]*>|<b\b[^>]*>|<i\b[^>]*>|<code\b[^>]*>|&nbsp;/gi;
    return regex.test(text);
};

type Props = {
    text: string;
};

const cleanerText = (text: string) => text.replace('</br>', '').replace('&lt;/br&gt;', '').replace('&lt;br&gt;', '');

const RichTextParser = ({ text }: Props) => {
    if (isRichTextParser(text)) {
        const createMarkup = () => {
            const cleanText = cleanerText(text);
            return { __html: cleanText };
        };
        return <span dangerouslySetInnerHTML={createMarkup()} />;
    }

    return <> {cleanerText(text)} </>;
};

export default RichTextParser;
