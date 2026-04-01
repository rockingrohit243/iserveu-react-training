//Task: 3 Create a div that changes its background color to red on onMouseEnter and back to blue on onMouseLeave.



import { useState } from "react";

const HoverBox = () => {
    const [color, setColor] = useState("blue");

    return (
        <div className="card">
            <h2>Hover Effect</h2>
            <div
                onMouseEnter={() => setColor("red")}
                onMouseLeave={() => setColor("blue")}
                style={{
                    height: "100px",
                    backgroundColor: color,
                    transition: "0.5s",
                }}
            />
        </div>
    );
};

export default HoverBox;