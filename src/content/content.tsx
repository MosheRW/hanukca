import React from "react";
import { Container } from "./content.style";
import Chapter from "./part/chapter/chapter";
import Verse from "./part/chapter/verse/verse";
import Part from "./part/part";
import mizmorShir from "../assets/Tehilim 30.json";
import he from "he";

function parseIntoObject(json: typeof mizmorShir) {
    const padre = JSON.parse(JSON.stringify(mizmorShir));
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

    return (
        <Container>
            <MizmorShir />
        </Container>
    );
}