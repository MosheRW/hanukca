import React, { use, useCallback, useEffect } from "react";
import menora from "./Menorah.svg";
import menu from "./hamburger-menu-more-svgrepo-com.svg";
import { Headline, HeadlineContainer, MenoraContainer, MenuButtonStyled, sidesWidth, TopBarContainer } from "./topBar.style"

export default function TopBar({ currentChapter, jumpToChapter }: { currentChapter: string, jumpToChapter: Function }) {

    const Menora = useCallback(() => {
        return <MenoraContainer src={menora} width={sidesWidth()} />


    }, [window.innerWidth])

    const Header = useCallback(() => {
        return (
            <HeadlineContainer>
                <Headline>
                    סדר הדלקת נרות
                </Headline>
                <Headline>
                    {currentChapter}
                </Headline>
            </HeadlineContainer>
        );

    }, [currentChapter])

    const MenuButton = useCallback(() => {
        return <button
            onClick={() => jumpToChapter("menu")}>
            <img src={menu} width={sidesWidth()} />
        </button>
    }, [jumpToChapter])


    return (
        <>
            <TopBarContainer>
                <Menora />
                <Header />
                <MenuButton />
            </TopBarContainer>
        </>)
}