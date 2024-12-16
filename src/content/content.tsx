import React from "react";
import { Container } from "./content.style";
import Chapter from "./part/chapter/chapter";
import Verse from "./part/chapter/verse/verse";
import Part from "./part/part";
import mizmorShir from "../assets/ Tehilim 30.json";
import vayehiNoaam from "../assets/ Tehilim 90 17.json";
import yoshevBester from "../assets/ Tehilim 91.json";
import hallelGadol from "../assets/ Tehilim 136 .json";
import ishtabach from "../assets/ Siddur Sefard, Shabbat Morning Services, Pesukei D'Zimrah 90.json";
import annaBeCoach from "../assets/ Siddur Sefard, Weekday Shacharit, Korbanot 23 .json";

function getTheNithSpaceFromEnd(text: string, n: number): number {

    for (let i = text.length; i >= 0; i--) {
        if (text[i] == " ") {
            n--;
        }
        if (n == 0) {
            return i;
        }
    }

    return -1;

}

function parseIntoObject(json: typeof mizmorShir) {
    const padre = JSON.parse(JSON.stringify(json));
    return JSON.parse(padre.verses);
}

function parseIntoArrary(obj: { [key: string]: any }) {
    let out = [];

    for (let key in obj) {
        out.push({ text: obj[key], key });
    }
    return out;

}
export default function Content() {

    function MizmorShir() {
        const out = parseIntoArrary(parseIntoObject(mizmorShir));
        return (<>
            <Part>
                <Chapter>
                    <>
                        {out.map((verse, index) =>
                            <Verse
                                pointer={verse.key}
                                text={verse.text}
                                key={'mizmirShir1' + index} />)}
                    </>
                </Chapter>
            </Part>
        </>)
    }

    function VayehiNoaamYoshevBester() {
        const out = parseIntoArrary(parseIntoObject(yoshevBester));

        return (<>
            <Part><>
                <Chapter maxTimes={7}>
                    <Verse text={vayehiNoaam.verses} key={'vayehiNoaam1'} />
                </Chapter>

                <Chapter maxTimes={7}>
                    <>
                        {out.map((verse, index) =>
                            <Verse
                                pointer={verse.key}
                                text={verse.text}
                                key={'vayehiNoaam' + index} />)}
                    </>
                </Chapter>
            </>
            </Part>
        </>)
    }

    function HallelGadol() {
        const out = hallelGadol.verses.map((verse: string) => [verse.substring(0, getTheNithSpaceFromEnd(verse, 3)), verse.substring(getTheNithSpaceFromEnd(verse, 3))]);



        return (<>
            <Part>
                <Chapter >
                    <>
                        {out.map((verse, index) =>
                            <Verse
                                biPartition
                                text={verse}
                                key={'vayehiNoaam' + index} />)}
                    </>

                </Chapter>
            </Part>
        </>)
    }

    function Ishtabach() {
        console.log(ishtabach, ishtabach.verses);
        const out = ishtabach.verses.split(":");
        return (<>
            <Part>
                <Chapter>
                    <>
                        {out.map((verse, index) =>
                            <Verse
                                pointer="  "
                                text={(verse + ":").trim()}
                                key={'Ishtabach' + index} />)}
                    </>
                </Chapter>
            </Part>
        </>)
    }

    function AnnaBeCoach() {
        console.log(annaBeCoach, annaBeCoach.verses);
        const out = annaBeCoach.verses.split(":");
        return (<>
            <Part>
                <Chapter>
                    <>
                        {out.map((verse, index) =>
                            <Verse
                                pointer="  "
                                text={(verse + ":").trim()}
                                key={'Ishtabach' + index} />)}
                    </>
                </Chapter>
            </Part>
        </>)
    }
    return (
        <Container>
            <MizmorShir />
            <VayehiNoaamYoshevBester />
            <HallelGadol />
            <Ishtabach />
            <AnnaBeCoach />
        </Container>
    );
}