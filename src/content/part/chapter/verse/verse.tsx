import { BufferBiPartition, Container, Pointer, SubContainer, Text } from "./verse.style";

interface Verse {
    text: string | string[];

    pointer?: string;
    decoration?: string | boolean;
    highlight?: boolean;
    biPartition?: boolean;
}

export default function Verse({ text, decoration = true, ...props }: Verse) {
    return (
        <Container>
            {props.pointer && <Pointer>{props.pointer}</Pointer>}
            {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
            {props.biPartition &&
                <SubContainer>

                    <Text highlighted>{text[0]} </Text>

                    <BufferBiPartition highlighted> - </BufferBiPartition>

                    <Text highlighted> {text[1]}</Text>
                </SubContainer>
                ||
                <Text highlighted>{text}</Text>}

            {decoration && <Text highlighted>{typeof decoration === "string" && decoration || "\""}</Text> || ``}
        </Container>
    );
}