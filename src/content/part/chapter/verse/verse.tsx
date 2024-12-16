import { BufferBiPartition, Container, Pointer, SubContainer, Text } from "./verse.style";

interface Verse {
    text: string | string[];

    pointer?: string | null;
    decoration?: string | boolean;
    highlight?: boolean;
    biPartition?: boolean;
    firstWordPointer?: boolean;
}

export default function Verse({ text, decoration = true, ...props }: Verse) {
    function parseIntoText(text: string | string[]) {
        if (typeof text === "string") {
            return `"  ${text}  "`;
        }
        return text.join("  -  ");
    }

    function getTheFirstWord(text: string | string[]): string {
        if (Array.isArray(text)) {
            return getTheFirstWord(text[0]);
        }

        return text.split(" ")[0];
    }

    function getWithoutTheFirstWord(text: string | string[]): string {
        if (Array.isArray(text)) {
            return getTheFirstWord(text[0]);
        }

        return text.replace(getTheFirstWord(text), "");

    }

    return (
        <Container biPartition={props.biPartition}>
            {props.pointer && <Pointer>{props.pointer + ' '}</Pointer>}
            {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
            {props.firstWordPointer && <Pointer>{getTheFirstWord(text)}</Pointer>}
            {/* <SubContainer> */}

                {props.biPartition &&
                    <>
                        <Text highlighted>{props.firstWordPointer && getWithoutTheFirstWord(text[0]) || text[0]} </Text>

                        <BufferBiPartition highlighted> - </BufferBiPartition>

                        <Text highlighted> {text[1]}</Text>
                    </>
                    ||
                    <Text highlighted>{props.firstWordPointer && getWithoutTheFirstWord(text) || text}</Text>}

                {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
                <br />
            {/* </SubContainer> */}

        </Container>
    );
}