import HanerotHalalu from "../assets/Siddur Ashkenaz, Festivals, Chanukah, Service for Lighting Chanukah Candles, Hanerot Hallalu 1 .json";
import { Chapters } from '../content/chapters';
import useVisibility from '../hooks/useVisibility';
import { whichDayOfHanuka } from '../timer/timer.helpers';
import { annaBeCoach, brachot1, brachot2, elMistater, hallelGadol, ishtabach, leshemIchud, maaozZtur, mizmorShir, vayehiNoaam, yoshevBester } from './chapters.index';
import { Container } from './content.style';
import Chapter from './part/chapter/chapter';
import Verse from './part/chapter/verse/verse';
import Part from './part/part';

function getTheNithSpaceFromEnd(text: string, n: number): number {
  for (let i = text.length; i >= 0; i--) {
    if (text[i] === ' ') {
      n--;
    }
    if (n === 0) {
      return i;
    }
  }

  return -1;
}

function parseIntoObject(json: typeof mizmorShir) {
  const padre = JSON.parse(JSON.stringify(json));
  return JSON.parse(padre.verses);
}

function parseIntoArrary(obj: { [key: string]: any }) {
  let out = [];

  for (let key in obj) {
    out.push({ text: obj[key], key });
  }
  return out;
}

function spleater(text: string) {
  return text
    .split(':')
    .map((verse: string, index: number, arr: string[]) =>
      (verse + (arr.length - 1 === index ? '' : ':')).trim()
    );
}

enum Monitor {
  CHAPTERS_WITH_NUMBERING = 'CHAPTERS_WITH_NUMBERING',
  CHAPTERS_WITHOUT_NUMBERING = 'CHAPTERS_WITHOUT_NUMBERING',
  VERSES_WITH_NUMBERING = 'VERSES_WITH_NUMBERING',
  VERSES_WITHOUT_NUMBERING = 'VERSES_WITHOUT_NUMBERING',
}

interface PrintI<T extends Monitor> {
  type: T;
  verses: T extends Monitor.CHAPTERS_WITH_NUMBERING | Monitor.VERSES_WITH_NUMBERING
  ? { text: string | string[]; key: string }[]
  : string[] | string[][];
  firstIsDescription?: boolean;
  maxTimes?: number;
  $biPartition?: boolean;
  decoration?: boolean;
  firstWordPointer?: boolean;
  getCurrentChapter?: () => void;
  chapter?: Chapters;
}
function Print({
  type,
  verses,
  firstIsDescription,
  maxTimes,
  $biPartition = false,
  decoration = false,
  firstWordPointer = true,
  getCurrentChapter,
  chapter,
}: PrintI<Monitor>) {
  const { ref, isVisible } = useVisibility(() => {
    getCurrentChapter && getCurrentChapter();
  });

  function subPrint(
    verse: { text: string | string[]; key: string } | string | string[],
    index: number,
    arr: { text: string | string[]; key: string }[] | string[] | string[][]
  ) {
    return (
      <Verse
        firstWordPointer={
          firstWordPointer &&
          !(type === Monitor.VERSES_WITH_NUMBERING) &&
          !(firstIsDescription && index === 0)
        }
        pointer={
          type === Monitor.VERSES_WITH_NUMBERING &&
            typeof verse !== 'string' &&
            !Array.isArray(verse)
            ? verse.key
            : null
        }
        text={
          typeof verse === 'string' || (Array.isArray(verse) && typeof verse[0] === 'string')
            ? verse
            : !Array.isArray(verse)
              ? verse.text
              : verse
        }
        $biPartition={$biPartition}
        decoration={decoration}
        key={'SUBPrint' + index}
      />
    );
  }
  return (
    <div ref={ref} key={'div' + type + new Date().getTime().toString()}>
      <Part key={'Part' + type + new Date().getTime().toString()} >
        <>
          {type === Monitor.CHAPTERS_WITH_NUMBERING || type === Monitor.CHAPTERS_WITHOUT_NUMBERING ? (
            <>
              {verses.map((verse, index, arr) => {
                return (
                  <Chapter
                    maxTimes={(maxTimes && maxTimes) || null}
                    key={'Chapter' + index + new Date().getTime().toString()}
                    chapter={chapter}
                  >
                    <>{subPrint(verse, index, arr)}</>
                  </Chapter>
                );
              })}
            </>
          ) : (
            <Chapter maxTimes={(maxTimes && maxTimes) || null} key={'Chapter'} chapter={chapter}>
              <>
                {(type === Monitor.VERSES_WITH_NUMBERING ||
                  type === Monitor.VERSES_WITHOUT_NUMBERING) &&
                  verses.map(subPrint)}
              </>
            </Chapter>
          )}
        </>
      </Part>
    </div>
  );
}

export default function Content({
  getCurrentChapter,
  scrollToChapter,
}: {
  getCurrentChapter: (chapter: Chapters) => void;
  scrollToChapter: (chapter: Chapters) => void;
}) {
  return (
    <Container>
      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(leshemIchud.verses)}
        chapter={Chapters.LeshemIchud}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.LeshemIchud);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={brachot1.verses}
        chapter={Chapters.Brachot}
        firstIsDescription
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.Brachot);
        }}
      />

      {whichDayOfHanuka(new Date()) === 1 ||
        (whichDayOfHanuka(new Date()) === 0 && (
          <Print
            type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
            verses={brachot2.verses}
            chapter={Chapters.Brachot}
            firstIsDescription
            getCurrentChapter={() => {
              getCurrentChapter(Chapters.Brachot);
            }}
          />
        ))}

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(HanerotHalalu.verses)}
        chapter={Chapters.HanerotHalalau}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.HanerotHalalau);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITH_NUMBERING}
        verses={[vayehiNoaam.verses]}
        chapter={Chapters.VayehiNoaam}
        maxTimes={7}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.VayehiNoaam);
        }}
      />

      <Print
        type={Monitor.VERSES_WITH_NUMBERING}
        verses={parseIntoArrary(parseIntoObject(yoshevBester))}
        chapter={Chapters.YoshevBester}
        maxTimes={7}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.YoshevBester);
        }}
      />

      <Print
        type={Monitor.VERSES_WITH_NUMBERING}
        verses={parseIntoArrary(parseIntoObject(mizmorShir))}
        chapter={Chapters.MizmorShir}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.MizmorShir);
        }}
      />

      <Print
        firstWordPointer={false}
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        $biPartition
        verses={hallelGadol.verses.map((verse: string) => [
          verse.substring(0, getTheNithSpaceFromEnd(verse, 3)),
          verse.substring(getTheNithSpaceFromEnd(verse, 3)),
        ])}
        chapter={Chapters.HallelGadol}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.HallelGadol);
        }}
      />

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(ishtabach.verses)}
        chapter={Chapters.Ishtabach}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.Ishtabach);
        }}
      />

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(annaBeCoach.verses)}
        chapter={Chapters.AnnaBeCoach}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.AnnaBeCoach);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={elMistater.verses}
        chapter={Chapters.ElMistater}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.ElMistater);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={maaozZtur.verses}
        chapter={Chapters.MaaozZtur}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.MaaozZtur);
        }}
      />
    </Container>
  );
}
