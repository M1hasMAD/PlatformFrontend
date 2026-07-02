import React, {useState} from 'react';
import classNames from 'classnames';

import styles from './styles.module.css';

type Props = {
    children: React.ReactNode;
};

const Spoiler = ({ children }: Props) => {
    const [isInvisible, setIsInvisible] = useState<boolean>(true);

    const handleClick = () => {
        setIsInvisible(!isInvisible);
    };

    return (
        <div onClick={handleClick} className={classNames(styles.spoiler, {[styles.invisible]: isInvisible})}>{children}</div>
    );
};

export default Spoiler;
