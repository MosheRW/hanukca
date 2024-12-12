import React from 'react';
import Verse from './verse/verse';

interface Chapter {
    children: React.ReactElement<typeof Verse[] | typeof Verse>;
}

export default function Chapter({ children }: Chapter) {
    return (
        <div>
            {children}
        </div>
    );
}