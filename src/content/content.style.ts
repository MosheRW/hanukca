import styled from "styled-components";

export const Container = styled.div`

/* display: flex; */
flex-direction: column;
justify-items: stretch;
padding-bottom: 3vh ;
padding-left: 4vw ;
padding-right: 4vw ;

height: fit-content;
max-width: 567px;

background-color: ${({theme})=> theme.BACKROUND_COLOR};

z-index: 10;
`; 