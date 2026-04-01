import { useState, useMemo } from "react";

const UseMemoDemo = () => {
    const [num, setNum] = useState(0);
    const [dark, setDark] = useState(false);

   const expensiveCalculation = (n) => {
    console.log("Calculating...");
    for (let i = 0; i < 1000000000; i++) {}
    return n * 2;
};

    const result = useMemo(() => expensiveCalculation(num), [num]);

    return (
        <div className="card">
            <h2>useMemo</h2>
            <p>Result: {result}</p>

            <button className="button" onClick={() => setNum(num + 1)}>
                Increment
            </button>

            <button className="button" onClick={() => setDark(!dark)}>
                Toggle Theme
            </button>
        </div>
    );
};

export default UseMemoDemo;