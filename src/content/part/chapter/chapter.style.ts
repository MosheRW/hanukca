import styled from "styled-components";
import { SUBTLE_ELEMENTS_COLOR } from "../../../App.style";

export const Container = styled.p`
direction: rtl;
text-justify: space-evenly;
width: 100wv;

`;
export const NumberContainerContainer = styled.div`
width: 100%;
display: flex;
justify-content: center;
`;

export const NumberContainer = styled.div`
text-align: center;
/* background-color: ${SUBTLE_ELEMENTS_COLOR}; */
/* border-radius: 50%; */
border-color: ${SUBTLE_ELEMENTS_COLOR};
border: 2px solid ${SUBTLE_ELEMENTS_COLOR}; 
border-width: 5px;
width: fit-content;
border-radius: 20px;
font-weight: bolder;
`;