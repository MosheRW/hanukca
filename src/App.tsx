import { useCallback, useMemo, useState } from 'react';
import ReactDOM from 'react-dom';
import { ThemeProvider } from 'styled-components';
import { Container } from './App.style';
import { Chapters, parseChapterIntoText } from './content/chapters';
import Content from './content/content';
import { CounterProvider } from './hooks/useCounter';
import useScrollDirectionDetector, { ScrollDirection } from './hooks/useScrollDirectionDetector';
import { darkTheme, lightTheme } from './theme/themes.style';
import useTheme from "./themeModeToggle/themeModeToggle";
import { default as TimerComponent } from './timer/timer';
import TopBar from './topBar/topBar';


function App() {
  const [chapter, setChapter] = useState(Chapters.LeshemIchud);

  const { isDarkMode, ThemeToggle } = useTheme();

  const { scrollDirection } = useScrollDirectionDetector();

  const set = useCallback((insertedChapter: Chapters) => {
    if (insertedChapter === chapter) {
    } else if (insertedChapter > chapter && scrollDirection === ScrollDirection.Down) {
      setChapter(insertedChapter);
    } else if (insertedChapter < chapter && scrollDirection === ScrollDirection.Up) {
      setChapter(insertedChapter);
    }
  }, [chapter, scrollDirection]);


  const main = useMemo(() => <Content
    getCurrentChapter={set}
    scrollToChapter={function (chapter: number): void {
      throw new Error('Function not implemented.');
    }} />, [set]);

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <Container>
        <TopBar currentChapter={useMemo(() => parseChapterIntoText(chapter), [chapter])} jumpToChapter={() => { }} />
        <CounterProvider>
          {main}
        </CounterProvider>
      </Container>
      {ReactDOM.createPortal(<TimerComponent />, document.body)}
      {ReactDOM.createPortal(<ThemeToggle />, document.body)}

    </ThemeProvider>
  );
}

export default App;
