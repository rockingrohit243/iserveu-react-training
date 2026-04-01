//Task: 2 create a toggle button using useState hook to change the text from ON to OFF and vice versa when the button is clicked. 
import { useState } from "react";

const Toggle = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="card">
      <h2>Toggle State</h2>
      <p>{isOn ? "ON 🔥" : "OFF ❄️"}</p>
      <button
        className="button"
        onClick={() => setIsOn(!isOn)}
        style={{ backgroundColor: "#54a0ff" }}
      >
        Toggle
      </button>
    </div>
  );
};

export default Toggle;