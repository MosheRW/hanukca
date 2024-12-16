import React from 'react';
import logo from './logo.svg';
import TopBar from './topBar/topBar';
import Content from './content/content';
import { BACKROUND_COLOR, Container } from './App.style';

export enum Chapters {
  LeshemIchud,
  Brachot,
  MizmorShir,
  VayehiNoaam,
  YoshevBester,
  HallelGadol,
  Ishtabach,
  AnnaBeCoach,
  ElMistater,
  MaaozZtur,
}
export function parseChapterIntoText(chapter: Chapters): string {
  switch (chapter) {
    case Chapters.LeshemIchud:
      return "לשם יחוד";
    case Chapters.Brachot:
      return "ברכות";
    case Chapters.MizmorShir:
      return "חנוכת הבית";
    case Chapters.VayehiNoaam:
      return "ויהית נועם";
    case Chapters.YoshevBester:
      return "יושב בסתר";
    case Chapters.HallelGadol:
      return "הלל הגדול";
    case Chapters.Ishtabach:
      return "נשמת";
    case Chapters.AnnaBeCoach:
      return "אנא בכח";
    case Chapters.ElMistater:
      return "אל מסתתר";
    case Chapters.MaaozZtur:
      return "מעוז צור";
    default:
      return "של חנוכה";
  }
}


function App() {

  document.title = "סדר הדלקת נרות";


  return (
    <>
      <Container>
        <TopBar currentChapter="chapter1" jumpToChapter={() => { }} />
        <Content />
      </Container>
    </>
  );
}

export default App;
