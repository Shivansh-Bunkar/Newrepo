import Card from "../components/Card";
import { requirements } from "../data/mockData";

function KeyRequirements() {
    return (
        <>
            <h1>Key Functional Requirements</h1>
            {requirements.map((req, i) => (
                <Card key={i} title={`Requirement ${i + 1}`}>
                    <p>{req}</p>
                </Card>
            ))}
        </>
    );
}

export default KeyRequirements;