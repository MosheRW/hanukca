import styled from "styled-components";

export const sidesWidth = () => {
    if (window.innerWidth < 500) {
        return "50"
    } else {
        return "100"
    }
}


export const TopBarContainer = styled.div`
position: sticky;
top: 0;
display: flex;
direction: ltr;
flex-direction: row;
height: ${window.innerHeight > window.innerWidth ? `10vh` : `14vh`};
width: 100%;
justify-content: space-between;
overflow: hidden;
background: radial-gradient(circle,${({theme})=> theme.PRIMARY_COLOR}, ${({theme})=> theme.SUBTLE_ELEMENTS_COLOR});
border-radius: 3vw;
`;

export const MenoraContainer = styled.img`
`;

export const MenuButtonStyled = styled.button`
width: ${sidesWidth()}px;
`;

export const HeadlineContainer = styled.h3`
text-align: center;
justify-items: center;
flex-direction: column;
width: 100%;
`;

export const Headline = styled.span`
font-size: auto;
`;