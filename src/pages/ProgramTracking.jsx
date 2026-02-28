import Card from "../components/Card";
import { programs } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import "../styles/program.css";

function ProgramTracking() {

    const { user } = useAuth();
    return (
        <>
            <h1>Program / Project Tracking</h1>
            {programs
                .filter(p => user?.role === "Admin" || !user || p.owner === user.role)
                .map((p, i) => (
                    <Card key={i} title={p.name}>

                        <p>Status: {p.status}</p>
                        <p>Owner: {p.owner}</p>
                        <p>Milestones: Prototype → Qualification → Production</p>
                        <p>
                            Health:
                            <span className={`status-${p.status.toLowerCase()}`}>
                                {p.status}
                            </span>
                        </p>
                    </Card>
                ))}
        </>
    );
}

export default ProgramTracking;