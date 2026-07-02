import React from 'react';

import List from '@/ui/List';
import {type ListStyleType} from '@/ui/List/types';

import RichTextParser from '@/utils/RichTextParser';

type Props = {
    style: ListStyleType;
    items: Array<string>;
};

const BlockList = ({style, items}: Props) => {
    return (
        <List style={style}>
            {items.map((item, index) => <RichTextParser text={item} key={index} />)}
        </List>
    );
};

export default BlockList;
