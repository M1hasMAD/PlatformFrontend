import React from 'react';
import { Draggable, DraggableProvidedDragHandleProps, DraggableStateSnapshot } from 'react-beautiful-dnd';

type Props = {
    id: string;
    index: number;
    children: ({
        dragHandleProps,
        snapshot
    }: {
        dragHandleProps: DraggableProvidedDragHandleProps | null | undefined;
        snapshot: DraggableStateSnapshot;
    }) => React.ReactNode;
};

export const Drag = ({ id, index, children }: Props) => {
    return (
        <Draggable draggableId={id} index={index}>
            {({ innerRef, draggableProps, dragHandleProps, }, snapshot) => {
                return (
                    <div ref={innerRef} {...draggableProps}
                        style={{
                            ...draggableProps.style,
                            left: 'unset !important',
                            top: 'unset !important',
                        }}
                    >
                        {children({ dragHandleProps, snapshot })}
                    </div>
                );
            }}
        </Draggable>
    );
};
