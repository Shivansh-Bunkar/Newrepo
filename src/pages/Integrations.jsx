import Card from "../components/Card";
import { integrations } from "../data/mockData";

function Integrations() {
    return (
        <>
            <h1>Integrations & Data Sources</h1>
            <ul className="card">
                <li>ERP: Orders, POs, invoices</li>
                <li>MES: Shop-floor progress, yields</li>
                <li>PLM: BOMs, ECO/ECR</li>
                <li>QMS: NCR/CAPA, audits</li>
                <li>WMS: Inventory & shipments</li>
            </ul>
            {integrations.map((i, index) => (
                <Card key={index} title={i.system}>
                    <p>{i.detail}</p>
                </Card>
            ))}
        </>
    );
}

export default Integrations;