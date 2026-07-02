import React from 'react';

import styles from './styles.module.css';

type Props = {
    children: React.ReactNode;
    style?: any;
}
const StoryWrap = ({children, style}: Props) => {
    return (
        <div className={styles.storyWrap} style={style}>
            {children}
        </div>
    );
};
export default StoryWrap;