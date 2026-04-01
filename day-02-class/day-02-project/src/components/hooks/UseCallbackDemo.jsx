import { useState, useCallback } from "react";

const UseCallbackDemo = () => {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        alert("Clicked!");
    }, []);

    return (
        <div className="card">
            <h2>useCallback</h2>

            <p>{count}</p>

            <button className="button" onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button className="button" onClick={handleClick}>
                Callback Button
            </button>
        </div>
    );
};

export default UseCallbackDemo;