import { Link } from "react-router-dom";
import { useAuth, rolePermissions } from "../context/AuthContext";

function Sidebar() {
    const { user } = useAuth();
    if (!user) return null;

    const allowed = rolePermissions[user.role] || [];

    return (
        <aside className="sidebar">
            <h3>{user.role}</h3>
            {allowed.includes("program") && <Link to="/">Program Tracking</Link>}
            {allowed.includes("production") && <Link to="/production">Production</Link>}
            {allowed.includes("quality") && <Link to="/quality">Quality</Link>}
            {allowed.includes("supply") && <Link to="/supply">Supply Chain</Link>}
            {allowed.includes("aftersales") && <Link to="/aftersales">After Sales</Link>}
            {allowed.includes("collaboration") && <Link to="/collaboration">Documents</Link>}
            {allowed.includes("analytics") && <Link to="/analytics">Analytics</Link>}
            {allowed.includes("integrations") && <Link to="/integrations">Integrations</Link>}
            {allowed.includes("core-data") && <Link to="/core-data">Core Data</Link>}
        </aside>
    );
}

export default Sidebar;