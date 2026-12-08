import styled from "styled-components";

export const Container = styled.p`
direction: rtl;
text-justify: space-evenly;
width: 100wv;
user-select: none;


`;
export const NumberContainerContainer = styled.div`
width: 100%;
display: flex;
justify-content: center;
user-select: none;
`;

export const NumberContainer = styled.div`
text-align: center;
border-color: ${({ theme }) => theme.SUBTLE_ELEMENTS_COLOR};
border: 2px solid ${({ theme }) => theme.SUBTLE_ELEMENTS_COLOR}; 
border-width: 5px;
width: fit-content;
border-radius: 20px;
font-weight: bolder;
user-select: none;
`;