import styled from 'styled-components';

export const Container = styled.div`
  background-color: ${({ theme }) => theme.TEXT_HIGHLIGHTS_COLOR};
  
  position: fixed;
  bottom: 5vh;
  padding: 1vh;
  width: 6ch;
  text-align: center;
  align-content: center;
  border:  solid ${({ theme }) => theme.ACCENT_COLOR};
  
  border-radius: 0 3ch  3ch 0;
  
  border-width: 0.3vh 0.25vh 0 0;
  font-size: larger;
  
  :hover {
    background-color: ${({ theme }) => theme.ACCENT_COLOR};
  }
`;
