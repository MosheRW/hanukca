import styled, { css } from "styled-components";

export const Container = styled.span<{ $biPartition?: boolean, $long?: boolean }>`
display: flex;
flex-wrap: wrap;
justify-content: space-between;
text-align: justify;
text-align-last: justify;
direction: rtl;


word-spacing: 0.5vmin; //problem with hallel
padding-right: 1vmin; // to space the text in counter from edge 

`;


const style = css<{ $highlighted?: boolean }>`
font-size: ${window.innerWidth < 430 ? `100%` : `150%`};
color: ${(props) => props.$highlighted ? ({ theme }) => theme.TEXT_HIGHLIGHTS_COLOR : ({ theme }) => theme.TEXT_COLOR};
${(props) => props.$highlighted ? `font-weight: bold;` : ``};

`
export const Text = styled.span<{ $highlighted?: boolean }>`
${style}
`;


export const Pointer = styled.span<{ $highlighted?: boolean }>`
${style}
color: ${({ theme }) => theme.ACCENT_COLOR};
`;


export const Buffer$biPartition = styled(Text) <{ $highlighted?: boolean }>`
`;