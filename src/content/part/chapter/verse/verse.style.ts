import styled, { css } from "styled-components";
import { ACCENT_COLOR, TEXT_COLOR, TEXT_HIGHLIGHTS_COLOR } from "../../../../App.style";

export const Container = styled.span<{ $biPartition?: boolean, $long?: boolean }>`
display: flex;
flex-wrap: wrap;
justify-content: space-between;
text-align: justify;
text-align-last: justify;
direction: rtl;


word-spacing: 0.5vmin; //problem with hallel


`;


const style = css<{ $highlighted?: boolean }>`
font-size: ${window.innerWidth < 430 ? `100%` : `150%`};
color: ${(props) => props.$highlighted ? TEXT_HIGHLIGHTS_COLOR : TEXT_COLOR};
${(props) => props.$highlighted ? `font-weight: bold;` : ``};

`
export const Text = styled.span<{ $highlighted?: boolean }>`
${style}
`;


export const Pointer = styled.span<{ $highlighted?: boolean }>`
${style}
color: ${ACCENT_COLOR};
`;


export const Buffer$biPartition = styled(Text) <{ $highlighted?: boolean }>`
`;