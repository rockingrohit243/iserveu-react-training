import { useState } from "react";

const UseStateDemo = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="card">
            <h2>useState</h2>

            <p style={{ fontSize: "24px", fontWeight: "bold" }}>{count}</p>

            <div style={{ display: "flex", gap: "10px" }}>

                <button className="button" onClick={() => setCount(count + 1)}>
                    ➕ Increment
                </button>

                <button className="button" onClick={() => setCount(count - 1)}>
                    ➖ Decrement
                </button>

                <button className="button" onClick={() => setCount(0)}>
                    🔄 Reset
                </button>

            </div>
        </div>
    );
};

export default UseStateDemo;