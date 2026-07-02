import React, { useEffect, useRef } from 'react';

type Props = {
    children: React.ReactNode;
    onClickOutside: () => void;
};

const ClickOutside = ({ children, onClickOutside }: Props) => {
    const containerRef = useRef<any>(null); // @todo: fix type

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                onClickOutside();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClickOutside]);

    return <div ref={containerRef}>{children}</div>;
};

export default ClickOutside;