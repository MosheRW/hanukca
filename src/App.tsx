import React from 'react';
import logo from './logo.svg';
import TopBar from './topBar/topBar';
import Content from './content/content';
import { BACKROUND_COLOR } from './App.style';


function App() {
  return (
    <>
    {/* <div style={{backgroundColor: BACKROUND_COLOR}}> */}
      <TopBar currentChapter="chapter1" jumpToChapter={() => { }} />
      <Content />
    {/* </div> */}
    </>
  );
}

export default App;
