import Card from "../components/Card";
import { analyticsData } from "../data/mockData";
import "../styles/analytics.css";

function Analytics() {
    return (
        <>
            <h1>Analytics, Reporting & Customer Experience</h1>
            <div className="grid">
                <div className="card">On-Time Delivery: 92%</div>
                <div className="card">Quality Trend: Improving</div>
                <div className="card">Capacity Utilization: 78%</div>
            </div>
            {analyticsData.map((a, i) => (
                <Card key={i} title={a.metric}>
                    <p>{a.value}</p>
                </Card>
            ))}
        </>
    );
}

export default Analytics;