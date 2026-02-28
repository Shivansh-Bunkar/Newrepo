import Card from "../components/Card";
import { quality } from "../data/mockData";
import "../styles/quality.css";
function QualityCompliance() {
    return (
        <>
            <h1>Quality Management & Compliance</h1>
            <div className="card">
                <h3>NCR-1023</h3>
                <p>Issue: Dimension mismatch</p>
                <p>Root Cause: Machine calibration</p>
                <p>Status: CAPA In Progress</p>
            </div>

            {
                quality.map((q, i) => (
                    <Card key={i} title={q.audit}>
                        <p>Status: {q.status}</p>
                    </Card>
                ))
            }
        </>
    );
}

export default QualityCompliance;