import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Nexgile Portal</h2>
            <div className="nav-links">
                <Link to="/">Program</Link>
                <Link to="/production">Production</Link>
                <Link to="/quality">Quality</Link>
                <Link to="/supply">Supply</Link>
                <Link to="/aftersales">AfterSales</Link>
                <Link to="/collaboration">Docs</Link>
                <Link to="/analytics">Analytics</Link>
                <Link to="/integrations">Integrations</Link>
                <Link to="/core-data">Core Data</Link>
                <Link to="/requirements">Requirements</Link>
                <Link to="/login">Login</Link>

            </div>
        </nav>
    );
}


export default Navbar;