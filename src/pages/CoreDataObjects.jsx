import Card from "../components/Card";
import { coreObjects } from "../data/mockData";

function CoreDataObjects() {
    return (
        <>
            <h1>Core Data Objects (Portal Vocabulary)</h1>
            {coreObjects.map((obj, i) => (
                <Card key={i} title={`Object ${i + 1}`}>
                    <p>{obj}</p>
                </Card>
            ))}
        </>
    );
}

export default CoreDataObjects;