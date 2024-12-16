import React from 'react';
import logo from './logo.svg';
import TopBar from './topBar/topBar';
import Content from './content/content';
import { BACKROUND_COLOR, Container } from './App.style';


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
