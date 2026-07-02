import React from 'react';
import Enzyme, {shallow} from 'enzyme';
import Adapter from '@cfaester/enzyme-adapter-react-18';

import Heading from './Heading';

Enzyme.configure({adapter: new Adapter()});

describe('Heading', () => {
    it('renders text correctly', () => {
        const heading = shallow(<Heading level={1}>Hello</Heading>);
        expect(heading.text()).toBe('<ThemeProvider />');
    });
});
