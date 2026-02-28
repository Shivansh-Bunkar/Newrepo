import { useState } from "react";

function GlobalSearch({ data }) {
    const [query, setQuery] = useState("");

    const filtered = data.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="search-box">
            <input
                placeholder="Global Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <ul>
                {filtered.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default GlobalSearch;