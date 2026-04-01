//Task: 4 Create a traffic light component that changes its color based on the button clicked (Red, Yellow, Green) using useState hook.

import { useState } from "react";
import TrafficLight from "./TrafficLight";

const TrafficLightContainer = () => {
    const [color, setColor] = useState("red");

    return (
        <div className="card">
            <h2>Traffic Controller 🚦</h2>

            <TrafficLight color={color} />

            <div style={{ marginTop: "10px", display: "flex", gap: "12px" }}>
                <button className="button" onClick={() => setColor("red")}>
                    Red
                </button>

                <button className="button" onClick={() => setColor("yellow")}>
                    Yellow
                </button>

                <button className="button" onClick={() => setColor("green")}>
                    Green
                </button>
            </div>
        </div>
    );
};

export default TrafficLightContainer;