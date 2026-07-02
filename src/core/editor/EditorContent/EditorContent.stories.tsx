/* eslint-disable no-useless-escape */
import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import EditorContent from './EditorContent';
import { faker } from '@faker-js/faker';

export default {
    title: 'Editor/Content',
    component: EditorContent,
    parameters: {
        layout: 'centered',
    },
} as Meta<typeof EditorContent>;

const Template: StoryFn<typeof EditorContent> = (args) => (
    <div style={{width: '753px'}}>
        <EditorContent {...args} />
    </div>
);

export const EditorContentComponent = Template.bind({});
EditorContentComponent.args = {
    blocks: [
        {
            type: 'liveStream',
            id: '0',
            data: {
                title: 'Stream for example',
                url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
                date: '2023-04-14T16:58:59',
                alias: 'MSK',
                zoneId: 'Europe/Moscow'
            }
        },
        {
            type: 'header',
            id: '1',
            data: {
                level: 2,
                text: 'Heading level 2 primary color'
            }
        },
        {
            type: 'paragraph',
            id: '2',
            data: {
                text: faker.lorem.paragraph()
            }
        },
        {
            type: 'header',
            id: '3',
            data: {
                level: 2,
                text: 'Heading level 2 secondary color'
            }
        },
        {
            type: 'paragraph',
            id: '4',
            data: {
                text: faker.lorem.paragraph()
            }
        },
        {
            type: 'list',
            id: '5',
            data: {
                style: 'unordered',
                items: ['List item 1 unordered', 'List item 2 unordered'],
            }
        },
        {
            type: 'paragraph',
            id: '5',
            data: {
                text: faker.lorem.paragraph()
            }
        },
        {
            type: 'image',
            id: '6',
            data: {
                file: {
                    url: 'https://www.intelligentliving.co/wp-content/uploads/2022/11/3d-game-art-model.jpg',
                },
                caption: 'Описание',
                stretched: false,
                withBackground: false,
                withBorder: false,
            }
        },
        {
            type: 'header',
            id: '7',
            data: {
                level: 2,
                text: 'Heading level 2 secondary color'
            }
        },
        {
            type: 'paragraph',
            id: '8',
            data: {
                text: faker.lorem.paragraph()
            }
        },
        {
            type: 'paragraph',
            id: '9',
            data: {
                text: faker.lorem.paragraph()
            }
        },
        {
            type: 'list',
            id: '10',
            data: {
                style: 'ordered',
                items: ['List item 1 ordered', 'List item 2 ordered', 'List item 3 ordered List item ordered List item ordered', 'List item 4 ordered'],
            }
        },
        {
            type: 'embed',
            id: '11',
            data: {
                service: 'youtube',
                embed: '',
                source: 'https://www.youtube.com/watch?v=6aBjJ7mviDc',
                caption: '',
                height: 100,
                width: 100,
            }
        },
        {
            type: 'paragraph',
            id: '12',
            data: {
                text: 'Some text with <a href="https://editorjs.io/configuration/"> link </a>',
            }
        },
        {
            type: 'paragraph',
            id: '17',
            data: {
                text: 'Some text with <b> bold </b> one',
            }
        },
        {
            type: 'paragraph',
            id: '13',
            data: {
                text: 'its not link <div href="https://editorjs.io/configuration/"> DIV example </div> ',
            }
        },
        {
            type: 'code',
            id: '15',
            data: {
                code: 'public class FactorialExample {\n    public static void main(String[] args) {\n        int number = 5; // The number for which factorial needs to be calculated\n        long factorial = calculateFactorial(number);\n        System.out.println(\"Factorial of \" + number + \" is: \" + factorial);\n    }\n    \n    public static long calculateFactorial(int n) {\n        if (n < 0) {\n            throw new IllegalArgumentException(\"Number must be non-negative.\");\n        }\n        \n        long factorial = 1;\n        for (int i = 1; i <= n; i++) {\n            factorial *= i;\n        }\n        \n        return factorial;\n    }\n}',
            }
        },
        {
            type: 'paragraph',
            id: '14',
            data: {
                text: 'text xss <iframe src="javascript:console.log(\\"xss\\")" />',
            }
        },
        {
            type: 'image',
            id: '15',
            data: {
                file: {
                    url: 'https://st.mngbcn.com/rcs/pics/static/T4/fotos/S20/47093772_DC.jpg?ts=1673359389209&imwidth=635&imdensity=2'
                },
                caption: 'Описание',
                stretched: false,
                withBackground: false,
                withBorder: false,
            }
        },
        {
            type: 'paragraph',
            id: '16',
            data: {
                text: `${faker.lorem.sentence()} <code class="inline-code">code block</code> ${faker.lorem.sentence()}`
            }
        },
    ]
};