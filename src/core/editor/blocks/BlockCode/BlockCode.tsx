import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { darcula } from 'react-syntax-highlighter/dist/cjs/styles/hljs';

import { useTheme } from '@/core/theme/ThemeProvider';
import { THEMES } from '@/core/theme/themes';

type Props = {
    code: string;
}

const CodeBlock = ({ code }: Props) => {
    const {theme} = useTheme();

    return (
        <SyntaxHighlighter language='java' codeTagProps={{style: {fontSize: 14}}} style={theme === THEMES.dark ? darcula : undefined}>
            {code}
        </SyntaxHighlighter>
    );
};

export default CodeBlock;