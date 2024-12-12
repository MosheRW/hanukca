import React from 'react';
import Chapter from './chapter/chapter';

interface Chapter {
    children: React.ReactElement<typeof Chapter[] | typeof Chapter>;
}

export default function Part({ children }: Chapter) {
    return (
        <div>
            {children}
        </div>
    );
}