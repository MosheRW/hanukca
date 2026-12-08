import React, { useState, useMemo } from 'react';
import logo from './logo.svg';
import TopBar from './topBar/topBar';
import Content from './content/content';
import { Container } from './App.style';
import ReactDOM from 'react-dom';
import Timerp from './timer/timer';
import useScrollDirectionDetector, { ScrollDirection } from './useSrollnes';
import { ThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from './theme/themes.style';
import useTheme from "./themeModeToggle/themeModeToggle";

export enum Chapters {
  LeshemIchud,
  Brachot,
  HanerotHalalau,
  VayehiNoaam,
  YoshevBester,
  MizmorShir,  
  HallelGadol,
  Ishtabach,
  AnnaBeCoach,
  ElMistater,
  MaaozZtur,
}
export function parseChapterIntoText(chapter: Chapters): string {
  switch (chapter) {
    case Chapters.LeshemIchud:
      return 'לשם יחוד';
    case Chapters.Brachot:
      return 'ברכות';
    case Chapters.MizmorShir:
      return 'חנוכת הבית';
      case Chapters.HanerotHalalau:
      return 'הנרות הללו';
    case Chapters.VayehiNoaam:
      return 'ויהי נועם';
    case Chapters.YoshevBester:
      return 'יושב בסתר';
    case Chapters.HallelGadol:
      return 'הלל הגדול';
    case Chapters.Ishtabach:
      return 'נשמת';
    case Chapters.AnnaBeCoach:
      return 'אנא בכח';
    case Chapters.ElMistater:
      return 'אל מסתתר';
    case Chapters.MaaozZtur:
      return 'מעוז צור';
    default:
      return 'של חנוכה';
  }
}

function App() {
  document.title = 'סדר הדלקת נרות';

  const [chapter, setChapter] = useState(Chapters.LeshemIchud);
  //const [darkMode, setDarkMode] = useState(false);
  
  const {isDarkMode, ThemeToggle} = useTheme();
  
  const { scrollDirection } = useScrollDirectionDetector();

  function set(insertedChapter: Chapters) {
    if (insertedChapter === chapter) {
    } else if (insertedChapter > chapter && scrollDirection === ScrollDirection.Down) {
      setChapter(insertedChapter);
    } else if (insertedChapter < chapter && scrollDirection === ScrollDirection.Up) {
      setChapter(insertedChapter);
    }
  }
  
  
  const main = useMemo(() =>  <Content
          getCurrentChapter={set}
          scrollToChapter={function (chapter: number): void {
            throw new Error('Function not implemented.');
          }} />,[set]);

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
    <Container>
        <TopBar currentChapter={useMemo(() => parseChapterIntoText(chapter), [chapter])} jumpToChapter={() => {}} />
    {main}
      {/* <Container>
        <TopBar currentChapter={parseChapterIntoText(chapter)} jumpToChapter={() => {}} />
        <Content
          getCurrentChapter={set}
          scrollToChapter={function (chapter: number): void {
            throw new Error('Function not implemented.');
          }} />
      </Container> */}
      </Container>
      {ReactDOM.createPortal(<Timerp />, document.body)}
      {ReactDOM.createPortal(<ThemeToggle />, document.body)}
      
    </ThemeProvider>
  );
}

export default App;
