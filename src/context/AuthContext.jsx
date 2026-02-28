import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// 🔐 Mock credentials (front-end only)
const credentials = {
    Admin: { username: "admin", password: "admin123" },
    Owner: { username: "owner", password: "owner123" },
    Engineering: { username: "eng", password: "1234" },
    "Supply Chain": { username: "supply", password: "1234" },
    Quality: { username: "quality", password: "1234" },
    "Manufacturing Ops": { username: "ops", password: "1234" },
    "Customer Success": { username: "customer", password: "1234" }
};

// 🎯 Role-based module permissions
export const rolePermissions = {
    Admin: [
        "program",
        "production",
        "quality",
        "supply",
        "aftersales",
        "collaboration",
        "analytics",
        "integrations",
        "core-data"
    ],
    Owner: ["analytics", "program", "supply", "quality"],
    Engineering: ["program", "collaboration", "core-data"],
    "Supply Chain": ["supply", "analytics", "integrations"],
    Quality: ["quality", "analytics"],
    "Manufacturing Ops": ["production", "analytics"],
    "Customer Success": ["program", "aftersales", "collaboration"]
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    // ✅ Single correct login function
    const login = (username, password, role) => {
        const valid = credentials[role];
        if (valid && username === valid.username && password === valid.password) {
            setUser({ username, role });
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);