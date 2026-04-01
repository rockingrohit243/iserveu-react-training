//Task: 2 create a text input field and display the live input below it using useState hook.

import { useState } from "react";

const TextMirror = () => {
    const [text, setText] = useState("");

    return (
        <div className="card">
            <h2>Live Input Mirror</h2>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ padding: "10px", width: "100%" }}
            />
            <p>{text}</p>
        </div>
    );
};

export default TextMirror;