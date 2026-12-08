import React, { useCallback, useState } from 'react';
export function Clickable({
    onClick,
    onDoubleClick,
    children,
}: {
    onClick: Function;
    onDoubleClick: Function;
    children: React.ReactNode;
}) {
    const [clickTimeout, setClickTimeout] = useState<NodeJS.Timeout | null>(null);

    const handleClick = useCallback(() => {
        if (clickTimeout) clearTimeout(clickTimeout);

        const timeout = setTimeout(() => {
            onClick();
        }, 200);

        setClickTimeout(timeout);
    }, [clickTimeout, onClick]);

    const handleDoubleClick = useCallback(() => {
        if (clickTimeout) {
            clearTimeout(clickTimeout);
            setClickTimeout(null);
        }

        onDoubleClick();
    }, [clickTimeout, onDoubleClick]);
    const additionalProps = { onClick: handleClick, onDoubleClick: handleDoubleClick };

    return (
        <div style={{ userSelect: 'none' }}>{React.isValidElement(children) ? React.cloneElement(children, additionalProps) : children}</div>
    );
}
