import React from 'react';
import Verse from './verse/verse';
import { Container } from './chapter.style';

interface Chapter {
    children: React.ReactElement<typeof Verse[] | typeof Verse>;
}

export default function Chapter({ children }: Chapter) {
    return (
        <Container>
            {children}
        </Container>
    );
}