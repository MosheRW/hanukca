import { BufferBiPartition, Container, Pointer, SubContainer, Text } from "./verse.style";

interface Verse {
    text: string | string[];

    pointer?: string;
    decoration?: string | boolean;
    highlight?: boolean;
    biPartition?: boolean;
}

export default function Verse({ text, decoration = true, ...props }: Verse) {
    function parseIntoText(text: string | string[]) {
        if (typeof text === "string") {
            return `"  ${text}  "`;
        }
        return text.join("  -  ");
    }

    return (
        <Container biPartition={props.biPartition}>
            {props.pointer && <Pointer>{props.pointer}</Pointer>}
            <SubContainer>

                {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
                {props.biPartition &&
                    <>
                        <Text highlighted>{text[0]} </Text>

                        <BufferBiPartition highlighted> - </BufferBiPartition>

                        <Text highlighted> {text[1]}</Text>
                    </>
                    ||
                    <Text highlighted>{text}</Text>}

                {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
            </SubContainer>

        </Container>
    );
}