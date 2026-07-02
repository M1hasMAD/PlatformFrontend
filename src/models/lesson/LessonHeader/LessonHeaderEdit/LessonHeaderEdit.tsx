import React, { useEffect, useState } from 'react';

import InputAutosize from '@/ui/InputAutosize/InputAutosize';
import LessonHeaderLayout from '../../ui/LessonHeaderLayout/LessonHeaderLayout';

type Props = {
    title: string;
    description?: string | null;
    onDataChange: ({title, description}: {title: string; description: string;}) => void;
}

const LessonHeaderEdit = ({ title, description, onDataChange }: Props) => {
    const [stateTitle, setStateTitle] = useState<string>(title);
    const [stateDescription, setStateDescription] = useState<string>(description || '');

    const handleChange = ({ title = stateTitle, description = stateDescription}) => {
        setStateTitle(title);
        setStateDescription(description);
    };

    const handleBlur = () => {
        if (stateTitle !== title || stateDescription !== description) {
            onDataChange({
                title: stateTitle,
                description: stateDescription
            });
        }
    };

    useEffect(() => {
        setStateTitle(title);
    }, [title]);

    useEffect(() => {
        setStateDescription(description || '');
    }, [description]);

    return (
        <LessonHeaderLayout 
            title={
                <InputAutosize
                    value={stateTitle}
                    variant='h1'
                    onChange={(value) => handleChange({title: value})} 
                    onBlur={handleBlur}
                />
            }
            description={
                <InputAutosize
                    value={stateDescription}
                    variant='bodyBig'
                    onChange={(value) => handleChange({description: value})}
                    onBlur={handleBlur}
                />
            }
        />
    );
};

export default React.memo(LessonHeaderEdit);