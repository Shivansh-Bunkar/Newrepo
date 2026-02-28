import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";
export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Admin"); // default valid role
    const [error, setError] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const success = login(username, password, role);

        if (success) {
            setError("");
            navigate("/");
        } else {
            setError("Invalid username or password");
        }
    };

    return (
        <div className="login-container">
            <form className="login-box" onSubmit={handleSubmit}>
                <h2>Nexgile Portal Login</h2>

                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"   // ✅ FIXED
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option>Admin</option>
                    <option>Owner</option>
                    <option>Engineering</option>
                    <option>Supply Chain</option>
                    <option>Quality</option>
                    <option>Manufacturing Ops</option>
                    <option>Customer Success</option>
                </select>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Login</button>
                <small>User Based access/login </small>
            </form>
        </div>
    );
}