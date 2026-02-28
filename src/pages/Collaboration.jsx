import { useState } from "react";
import "../styles/collaboration.css";

function Collaboration() {
    const [search, setSearch] = useState("");
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState(""); // separate input state

    const send = () => {
        if (text.trim() !== "") {
            setMessages([...messages, text]); // add typed message
            setText(""); // clear input
        }
    };

    const filteredMessages = messages.filter(m =>
        m.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <h1>Project Collaboration</h1>

            <div className="card">
                {/* Search box */}
                <input
                    placeholder="Search messages..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* Messages */}
                <div style={{ margin: "10px 0" }}>
                    {filteredMessages.map((m, i) => (
                        <p key={i}>{m}</p>
                    ))}
                </div>

                {/* Send message */}
                <input
                    placeholder="Type message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button onClick={send}>Send</button>
            </div>
        </>
    );
}

export default Collaboration;