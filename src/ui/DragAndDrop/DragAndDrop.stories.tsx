import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import {DragAndDrop, Drag, Drop} from './index';

export default {
    title: 'Drag and drop',
    parameters: {
        layout: 'fullscreen',
    },

} as Meta;

const items = [
    { id: 'abc', name: 'First' },
    { id: 'def', name: 'Second' },
    { id: 'jhi', name: 'Third' }
];

const Template: StoryFn = () => {
    return (
        <DragAndDrop onDragEnd={() => console.log('drag ended')}>
            <div>
                <Drop key="a" id="a" type="droppable-item">
                    {items.map((item, index) => (
                        <Drag
                            key={item.id}
                            id={item.id}
                            index={index}
                        >
                            {(dragHandleProps) => {
                                return (
                                    <div>
                                        <div {...dragHandleProps}>{item.name}</div>
                                    </div>
                                );
                            }}
                        </Drag>
                    ))}
                </Drop>
            </div>
        </DragAndDrop>
    );
};

export const dnd = Template.bind({});
dnd.args = {};