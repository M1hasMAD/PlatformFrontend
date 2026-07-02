import React, {ReactNode} from 'react';

import Text from '@/ui/Text/Text';
import styles from './styles.module.css';

type Props = {
    children: ReactNode;
}

const BlockParagraph = ({children}: Props) => {
    return <Text className={styles.blockParagraph}>{children}</Text>;

};

export default BlockParagraph;