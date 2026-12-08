export enum Chapters {
    LeshemIchud,
    Brachot,
    HanerotHalalau,
    VayehiNoaam,
    YoshevBester,
    MizmorShir,
    HallelGadol,
    Ishtabach,
    AnnaBeCoach,
    ElMistater,
    MaaozZtur,
}
export function parseChapterIntoText(chapter: Chapters): string {
    switch (chapter) {
        case Chapters.LeshemIchud:
            return 'לשם יחוד';
        case Chapters.Brachot:
            return 'ברכות';
        case Chapters.MizmorShir:
            return 'חנוכת הבית';
        case Chapters.HanerotHalalau:
            return 'הנרות הללו';
        case Chapters.VayehiNoaam:
            return 'ויהי נועם';
        case Chapters.YoshevBester:
            return 'יושב בסתר';
        case Chapters.HallelGadol:
            return 'הלל הגדול';
        case Chapters.Ishtabach:
            return 'נשמת';
        case Chapters.AnnaBeCoach:
            return 'אנא בכח';
        case Chapters.ElMistater:
            return 'אל מסתתר';
        case Chapters.MaaozZtur:
            return 'מעוז צור';
        default:
            return 'של חנוכה';
    }
}