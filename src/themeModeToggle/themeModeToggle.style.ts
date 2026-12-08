import styled from 'styled-components';

export const Container = styled.div`
  background-color: ${({ theme }) => theme.TEXT_HIGHLIGHTS_COLOR};
  
  position: fixed;
  bottom: 5vh;
  right: 0;
  padding: 1vh;
  width: 2ch;
  text-align: center;
  align-content: center;
  border:  solid ${({ theme }) => theme.ACCENT_COLOR};
  
  border-radius: 3ch  0 0 3ch;
  
  border-width: 0 0 0.3vh 0.25vh ;
  font-size: larger;
  user-select: none;
  :hover {
    background-color: ${({ theme }) => theme.ACCENT_COLOR};
  }
`;
