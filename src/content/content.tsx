import { Container } from "./content.style";
import Chapter from "./part/chapter/chapter";
import Verse from "./part/chapter/verse/verse";
import Part from "./part/part";


export default function Content() {

    function MizmorShir() {
        return (<>
            <Part>
                <Chapter>
                    <>
                    <Verse
                        pointer="א"
                        text={"מִזְמוֹר:  שִׁיר-חֲנֻכַּת הַבַּיִת לְדָוִד"} />
                       
                    <Verse
                        pointer="ב"
                        biPartition
                        text={["אֲרוֹמִמְךָ יְהוָה, כִּי דִלִּיתָנִי;", "וְלֹא-שִׂמַּחְתָּ אֹיְבַי לִי"]} />
                        
                        <Verse
                        pointer="ג"
                        biPartition
                        text={["יְהוָה אֱלֹהָי", "שִׁוַּעְתִּי אֵלֶיךָ, וַתִּרְפָּאֵנִי"]} />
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