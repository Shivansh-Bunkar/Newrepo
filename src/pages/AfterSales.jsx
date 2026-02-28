import Card from "../components/Card";
import { rma } from "../data/mockData";

function AfterSales() {
    return (
        <>
            <h1>After-Sales Service (RMA / Repair)</h1>
            {rma.map((r, i) => (
                <Card key={i} title={r.id}>
                    <p>Status: {r.status}</p>
                </Card>
            ))}
        </>
    );
}

export default AfterSales;