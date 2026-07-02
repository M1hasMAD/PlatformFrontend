import React from 'react';

type Props = {
    condition: boolean;
    wrapper: (child: React.ReactNode) => React.ReactNode;
    children: React.ReactNode;
};

const ConditionalWrapper = ({ condition, wrapper, children }: Props) => {
    return (
        <>
            {condition ? wrapper(children) : children}
        </>
    );
};

export default ConditionalWrapper;