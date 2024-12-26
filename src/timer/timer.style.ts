import styled from 'styled-components';
import { ACCENT_COLOR, TEXT_HIGHLIGHTS_COLOR } from '../App.style';

export const Container = styled.div`
  background-color: ${TEXT_HIGHLIGHTS_COLOR};
  
  position: fixed;
  bottom: 5vh;
  padding: 1vh;
  width: 6ch;
  text-align: center;
  align-content: center;
  border:  solid ${ACCENT_COLOR};
  
  border-radius: 0 50%  50% 0;
  
  border-width: 0.3vh 0.25vh 0 0;
  font-size: larger;
  
  :hover {
    background-color: ${ACCENT_COLOR};
  }
`;
