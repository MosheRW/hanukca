import React from 'react';
import Verse from './verse/verse';
import { Container, NumberContainer } from './chapter.style';
import { Pointer } from './verse/verse.style';

interface Chapter {
    children: React.ReactElement<typeof Verse[] | typeof Verse>;
    maxTimes?: number | null;
}

export default function Chapter({ maxTimes = null, children }: Chapter) {
    const [times, setTimes] = React.useState(0);

    return (
        <>
            {maxTimes &&
                <NumberContainer>
                    <Verse
                        decoration={false}
                        pointer={`${times}`}
                        text={''} />
                </NumberContainer>}
            <Container onClick={() => maxTimes && setTimes((times + 1) % (maxTimes + 1))}>


                {children}

            </Container>
        </>
    );
}