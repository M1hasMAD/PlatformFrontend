import React from 'react';

import Avatar from '@/ui/Avatar';
import Chip from '@/ui/Chip';
import Text, {TEXT_VARIANTS} from '@/ui/Text';

import { useUserContext } from '../CurrentUserProvider';

import styles from './styles.module.css';

const CurrentUserChip = () => {
    const { name, avatarUrl } = useUserContext();

    if (!name) {
        return null;
    }
    
    return (
        <Chip className={styles.userChip}>
            <Avatar src={avatarUrl || undefined} name={name}/>
            <Text className={styles.userChipName} variant={TEXT_VARIANTS.subtitleSmall}>{name}</Text>            
        </Chip>
    );
};
export default CurrentUserChip;
