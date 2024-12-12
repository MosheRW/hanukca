import styled from "styled-components";
import { ACCENT_COLOR, TEXT_COLOR, TEXT_HIGHLIGHTS_COLOR } from "../../../../App.style";

export const Container = styled.div`
display:flex;
direction: rtl;
align-items: right;
flex-direction: row;
`;

export const SubContainer = styled.div`
display:flex;
direction: rtl;
flex-direction: row;
justify-content: space-between;
width: 100%;
`;

export const Text = styled.p<{ highlighted?: boolean }>`
font-size: auto;
color: ${(props) => props.highlighted ? TEXT_HIGHLIGHTS_COLOR : TEXT_COLOR};
${(props) => props.highlighted ? `font-weight: bold;` : ``};
`;

export const Pointer = styled.p`
color: ${ACCENT_COLOR};
padding-left: 1vw;
`;


export const BufferBiPartition = styled(Text)<{ highlighted?: boolean }>`
`;