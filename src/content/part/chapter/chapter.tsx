import React, { useMemo } from 'react';
import { useCounter } from '../../../hooks/useCounter';
import { Chapters, parseChapterIntoText } from '../../chapters';
import { Container, NumberContainer, NumberContainerContainer } from './chapter.style';
import Verse from './verse/verse';

interface ChapterI {
    children: React.ReactElement<typeof Verse[] | typeof Verse>;
    maxTimes?: number | null;
    chapter?: Chapters;

}

export default function Chapter({ maxTimes = null, children, chapter }: ChapterI) {

    const counter = useCounter();
    const times = useMemo(() => chapter ? counter.getCounter(parseChapterIntoText(chapter)) ?? 0 : 0,
        // eslint-disable-next-line react-hooks/exhaustive-deps 
        [counter.getCounter(parseChapterIntoText(chapter || Chapters.LeshemIchud))]);

    const pointer = useMemo(() => maxTimes && times > 0 && times < maxTimes ? `${times}/${maxTimes}` : undefined, [times, maxTimes]);
    const text = useMemo(() => {
        if (times <= 0) return 'להתחיל';
        else if (maxTimes && times >= maxTimes) return 'סיים';
        return ''
    }, [times, maxTimes]);
    return (
        <>
            {maxTimes && chapter &&
                <NumberContainerContainer>
                    <NumberContainer>
                        <Verse
                            decoration={false}
                            pointer={pointer}
                            text={text} />
                    </NumberContainer>
                </NumberContainerContainer>
            }
            <Container onClick={() => maxTimes && chapter && counter.setCounter(parseChapterIntoText(chapter), (times + 1) % (maxTimes + 1))}>
                {children}

            </Container>
        </>
    );
}