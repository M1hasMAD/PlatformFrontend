import React from 'react';

import Paper from '@/ui/Paper';
import Text from '@/ui/Text/Text';

import styles from './styles.module.css';

type Props = {
    caption?: string;
};

const Caption = ({ caption }: Props): React.ReactElement | null  => {
    
    if (!caption) {
        return null;  
    }

    return (
        <Paper className={styles.paper}>
            <Text className={styles.caption}> {caption} </Text>
        </Paper>
    );
};

export default Caption;
