import styled from "styled-components";
import * as styles from "../App.style";

export const Container = styled.div`
position: fixed;
top: 10vh;
display: flex;
flex-direction: column;
/* align-items: center;*/
padding-top: 3vh ;
padding-bottom: 3vh ;
padding-left: 4vw ;
padding-right: 4vw ;

overflow-y: scroll;

height: 90vh;

background-color: ${styles.BACKROUND_COLOR};

z-index: 10;
`;