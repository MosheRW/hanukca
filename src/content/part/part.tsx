import React from 'react';
import Chapter from './chapter/chapter';
import { Container } from './part.style';

interface Chapter {
    children: React.ReactElement<typeof Chapter[] | typeof Chapter>;
}

export default function Part({ children }: Chapter) {
    return (
        <Container>
            {children}
        </Container>
    );
}