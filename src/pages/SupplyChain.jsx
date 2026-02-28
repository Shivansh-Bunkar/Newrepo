import Card from "../components/Card";
import { suppliers } from "../data/mockData";
import "../styles/supply.css";
function SupplyChain() {
    return (
        <>
            <h1>Supply Chain & Materials Visibility</h1>
            <div className="card">
                <p>PO-7789 | Supplier: ABC Corp | Status: In Transit</p>
                <p>Inventory: 450 Available | Min Threshold: 200</p>
            </div>
            {suppliers.map((s, i) => (
                <Card key={i} title={s.name}>
                    <p>Lead Time: {s.leadTime}</p>
                    <p>Score: {s.score}</p>
                </Card>
            ))}
        </>
    );
}

export default SupplyChain;