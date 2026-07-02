import React, { useEffect, useState } from 'react';
import { Droppable, } from 'react-beautiful-dnd';

type Props = {
    id: string;
    type: string;
    children: React.ReactNode;
};

export const Drop = ({ id, type, children }: Props) => {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const animation = requestAnimationFrame(() => setEnabled(true));
        return () => {
            cancelAnimationFrame(animation);
            setEnabled(false);
        };
    }, []);

    if (!enabled) {
        return null;
    }

    return (
        <Droppable droppableId={id} type={type}>
            {({innerRef, droppableProps, placeholder}) => {
                return (
                    <div ref={innerRef} {...droppableProps}>
                        {children}
                        {placeholder}
                    </div>
                );
            }}
        </Droppable>
    );
};

export default Drop;