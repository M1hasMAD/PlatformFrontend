import React, { useCallback, useRef, useEffect } from 'react';
import classNames from 'classnames';
import TextareaAutosize from '@mui/base/TextareaAutosize';

import { TextVariantsType } from '@/ui/Text/types';
import { HeadingTypes } from './types';

import style from './styles.module.css';
import textVariants from '@/ui/Text/variants.module.css';
import headingVariants from '@/ui/Heading/variants.module.css';

type Props = {
    value: string;
    placeholder?: string;
    onChange: (value: string) => void;
    onBlur?: (value: string) => void;
    isAutofocused?: boolean;
    variant: TextVariantsType | HeadingTypes;
    className?: string;
};

const variants = { ...headingVariants, ...textVariants };

const InputAutosize = ({
    value,
    placeholder,
    onChange,
    onBlur,
    isAutofocused = false,
    variant,
    className
}: Props) => {
    const inputRef  = useRef<HTMLTextAreaElement | null>(null);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
    }, [onChange]);

    const handleBlur = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
        if(onBlur){
            onBlur(e.target.value);
        }
    }, [onBlur]);

    useEffect(() => {
        if (isAutofocused) {
            inputRef.current?.focus();
        }
    }, [isAutofocused]);

    return (
        <TextareaAutosize 
            ref={inputRef}
            value={value}
            placeholder={placeholder}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classNames(style.input, variants[variant], className)} />
    );
};

export default InputAutosize;