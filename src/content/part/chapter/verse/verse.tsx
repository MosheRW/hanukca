import { ReactElement } from "react";
import { Buffer$biPartition, Container, Pointer, Text } from "./verse.style";

interface Verse {
    text: string | string[];

    pointer?: string | null;
    decoration?: string | boolean;
    highlight?: boolean;
    $biPartition?: boolean;
    firstWordPointer?: boolean;
}

export default function Verse({ text, decoration = true, ...props }: Verse) {
    function ParseStringIntoTextArray({ text }: { text: string }): React.ReactElement<typeof Text | typeof Text[]> {

        const textArray = text.split(" ");

        return <>{textArray.map((word, index) => <Text $highlighted={props.highlight} key={'Text' + index}>{`${word}${"\u00A0"}`}</Text>)}</>;

    }

    function getTheFirstWord(text: string | string[]): string {
        if (Array.isArray(text)) {
            return getTheFirstWord(text[0]).trim() + "\u00A0";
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
        <Container
            $long={Array.isArray(text) || text.length > 300}
            $biPartition={props.$biPartition}>


            {props.pointer &&
                <Pointer>
                    {"\u00A0" + props.pointer + "\u00A0"}
                </Pointer>}

            {decoration &&
                <Text $highlighted={props.highlight}>
                    {typeof decoration === "string" && decoration || "\""}
                </Text>}

            {props.firstWordPointer &&
                <Pointer>
                    {getTheFirstWord(text)}
                </Pointer>}

            {props.$biPartition ?
                <>
                    <Text $highlighted={props.highlight}>
                        {props.firstWordPointer && getWithoutTheFirstWord(text[0]) || text[0]}
                    </Text>
                    <Buffer$biPartition $highlighted={props.highlight}> - </Buffer$biPartition>
                    <Text $highlighted={props.highlight}>
                        {text[1]}
                    </Text>
                </>
                :
                <ParseStringIntoTextArray
                    text={props.firstWordPointer && !Array.isArray(text) ? getWithoutTheFirstWord(text) : Array.isArray(text) ? text[0] : text} />
            }

            {decoration &&

                <Text $highlighted={props.highlight}>
                    {typeof decoration === "string" && decoration || "\""}
                </Text>}
        </Container>
    );
}