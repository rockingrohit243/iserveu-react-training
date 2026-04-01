import { useState, useEffect } from "react";

const UseEffectDemo = () => {
    const [time, setTime] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="card">
            <h2>useEffect</h2>
            <p>Timer: {time}s</p>
        </div>
    );
};

export default UseEffectDemo;