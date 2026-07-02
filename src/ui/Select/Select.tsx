import React, { ChangeEvent } from 'react';

import classNames from 'classnames';
import styles from './styles.module.css';

type Option = {
    [key: string]: string;
};

type Props = {
    className?: string;
    options: Option[];
    value: string;
    defaultLabel: string;
    onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
    labelName: string;
    valueName: string;
};

const Select = ({
    className,
    options,
    value,
    defaultLabel,
    onChange,
    labelName,
    valueName,
}: Props) => {
    return (
        <select
            value={value}
            onChange={onChange}
            className={classNames(styles.select, className)}
        >
            <option value="" selected disabled hidden>{defaultLabel}</option>
            {options.map((option, key) => (
                <option key={key} value={option[valueName]}>
                    {option[labelName]}
                </option>
            ))}
        </select>
    );
};

export default Select;
