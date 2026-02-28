import Card from "../components/Card";
import { production } from "../data/mockData";
import "../styles/production.css";

function ProductionVisibility() {
    return (
        <>
            <h1>Production Visibility</h1>

            <div className="grid">
                <div className="card">WIP: 120 Units</div>
                <div className="card">Yield: 95%</div>
                <div className="card">Rework: 5%</div>
                <div className="card">Bottleneck: Station 3</div>
            </div>
            {production.map((p, i) => (
                <Card key={i} title={p.line}>
                    <p>WIP: {p.wip}</p>
                    <p>Yield: {p.yield}</p>
                </Card>
            ))}
        </>
    );
}

export default ProductionVisibility;