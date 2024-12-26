import React from 'react';
import { Container } from './content.style';
import Chapter from './part/chapter/chapter';
import Verse from './part/chapter/verse/verse';
import Part from './part/part';
import mizmorShir from '../assets/ Tehilim 30.json';
import vayehiNoaam from '../assets/ Tehilim 90 17.json';
import yoshevBester from '../assets/ Tehilim 91.json';
import hallelGadol from '../assets/ Tehilim 136 .json';
import ishtabach from "../assets/ Siddur Sefard, Shabbat Morning Services, Pesukei D'Zimrah 90.json";
import annaBeCoach from '../assets/ Siddur Sefard, Weekday Shacharit, Korbanot 23 .json';
import elMistater from '../assets/Shabbat Siddur Sefard Linear, Songs for Seudah Shelishis .json';
import maaozZtur from '../assets/siddur Sefard, Chanukah, Menorah Lighting  13-18.json';
import leshemIchud from '../assets/Siddur Sefard, Chanukah, Menorah Lighting 5.json';
import brachot1 from '../assets/Siddur Sefard, Chanukah, Menorah Lighting 1.json';
import brachot2 from '../assets/Siddur Sefard, Chanukah, Menorah Lighting 2.json';
import { Chapters } from '../App';
import useVisibility from '../useVisibility';
import { whichDayOofHanukka } from '../timer/timer';
import HanerotHalalu from "../assets/Siddur Ashkenaz, Festivals, Chanukah, Service for Lighting Chanukah Candles, Hanerot Hallalu 1 .json"

function getTheNithSpaceFromEnd(text: string, n: number): number {
  for (let i = text.length; i >= 0; i--) {
    if (text[i] == ' ') {
      n--;
    }
    if (n == 0) {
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
      (verse + (arr.length - 1 == index ? '' : ':')).trim()
    );
}

enum Monitor {
  CHAPTERS_WITH_NUMBERING = 'CHAPTERS_WITH_NUMBERING',
  CHAPTERS_WITHOUT_NUMBERING = 'CHAPTERS_WITHOUT_NUMBERING',
  VERSES_WITH_NUMBERING = 'VERSES_WITH_NUMBERING',
  VERSES_WITHOUT_NUMBERING = 'VERSES_WITHOUT_NUMBERING',
}

interface Print<T extends Monitor> {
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
}: Print<Monitor>) {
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
          !(type == Monitor.VERSES_WITH_NUMBERING) &&
          !(firstIsDescription && index == 0)
        }
        pointer={
          type == Monitor.VERSES_WITH_NUMBERING &&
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
      <Part key={'Part' + type + new Date().getTime().toString()}>
        <>
          {type == Monitor.CHAPTERS_WITH_NUMBERING || type == Monitor.CHAPTERS_WITHOUT_NUMBERING ? (
            <>
              {verses.map((verse, index, arr) => {
                return (
                  <Chapter
                    maxTimes={(maxTimes && maxTimes) || null}
                    key={'Chapter' + index + new Date().getTime().toString()}
                  >
                    <>{subPrint(verse, index, arr)}</>
                  </Chapter>
                );
              })}
            </>
          ) : (
            <Chapter maxTimes={(maxTimes && maxTimes) || null} key={'Chapter'}>
              <>
                {(type == Monitor.VERSES_WITH_NUMBERING ||
                  type == Monitor.VERSES_WITHOUT_NUMBERING) &&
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
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.LeshemIchud);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={brachot1.verses}
        firstIsDescription
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.Brachot);
        }}
      />

      {whichDayOofHanukka(new Date()) == '1' ||
        (whichDayOofHanukka(new Date()) == 0 && (
          <Print
            type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
            verses={brachot2.verses}
            firstIsDescription
            getCurrentChapter={() => {
              getCurrentChapter(Chapters.Brachot);
            }}
          />
        ))}

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(HanerotHalalu.verses)}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.HanerotHalalau);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITH_NUMBERING}
        verses={[vayehiNoaam.verses]}
        maxTimes={7}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.VayehiNoaam);
        }}
      />

      <Print
        type={Monitor.VERSES_WITH_NUMBERING}
        verses={parseIntoArrary(parseIntoObject(yoshevBester))}
        maxTimes={7}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.YoshevBester);
        }}
      />

      <Print
        type={Monitor.VERSES_WITH_NUMBERING}
        verses={parseIntoArrary(parseIntoObject(mizmorShir))}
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
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.HallelGadol);
        }}
      />

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(ishtabach.verses)}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.Ishtabach);
        }}
      />

      <Print
        type={Monitor.VERSES_WITHOUT_NUMBERING}
        verses={spleater(annaBeCoach.verses)}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.AnnaBeCoach);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={elMistater.verses}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.ElMistater);
        }}
      />

      <Print
        type={Monitor.CHAPTERS_WITHOUT_NUMBERING}
        verses={maaozZtur.verses}
        getCurrentChapter={() => {
          getCurrentChapter(Chapters.MaaozZtur);
        }}
      />
    </Container>
  );
}
