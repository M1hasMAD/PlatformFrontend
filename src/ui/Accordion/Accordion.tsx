import React from 'react';
import AnimateHeight from 'react-animate-height';
import classNames from 'classnames';
import Icon from '@/ui/Icon';

import styles from './styles.module.css';

type Props = {
    summary: React.ReactNode;
    children: React.ReactNode;
    isExpanded: boolean;
    onChange: () => void;
    className?: string
}

const Accordion = ({
    summary,
    children,
    isExpanded,
    onChange,
    className
}: Props) => {
    const handleClick = () => {
        onChange();
    };

    return (
        <>
            <div className={classNames(styles.accordionSummary, className)} onClick={handleClick}>
                <div className={styles.accordionSummaryContent}>{summary}</div>
                <Icon name='arrowDown' size='small' className={classNames(styles.accordionArrow, {[styles['expanded']]: isExpanded})} />
            </div>

            <AnimateHeight 
                duration={300}
                height={isExpanded ? 'auto' : 0} 
                className={styles.accordionContent}
            >
                {children}
            </AnimateHeight>
        </>
    );
};

export default Accordion;