import styled, { css } from "styled-components";
import { ACCENT_COLOR, TEXT_COLOR, TEXT_HIGHLIGHTS_COLOR } from "../../../../App.style";

export const Container = styled.span<{ biPartition?: boolean }>`
${(props) => props.biPartition ? `display: flex;` : ``};


`;

export const SubContainer = styled.span`
justify-content: space-evenly;

`;

const style = css<{ highlighted?: boolean }>`
font-size: auto;
color: ${(props) => props.highlighted ? TEXT_HIGHLIGHTS_COLOR : TEXT_COLOR};
${(props) => props.highlighted ? `font-weight: bold;` : ``};
`
export const Text = styled.span<{ highlighted?: boolean }>`
${style}
/* font-size: auto;
color: ${(props) => props.highlighted ? TEXT_HIGHLIGHTS_COLOR : TEXT_COLOR};
${(props) => props.highlighted ? `font-weight: bold;` : ``}; */
`;


export const Pointer = styled.span`
color: ${ACCENT_COLOR};
padding-left: 1vw;
padding-right: 1vw;
`;


export const BufferBiPartition = styled(Text) <{ highlighted?: boolean }>`
`;