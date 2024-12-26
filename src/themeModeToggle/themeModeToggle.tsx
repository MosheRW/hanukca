import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {Container} from "./themeModeToggle.style";

export default function useTheme() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  function ThemeToggle(){
  return (
      <Container onClick={() => setIsDarkMode(!isDarkMode)}>
      {isDarkMode ? '🌞' : '🌜'}
      </Container>  );
  }
  
  return {isDarkMode, ThemeToggle};
}
