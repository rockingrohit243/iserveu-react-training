//Task: 1 pass propes from parent to child component and use it in child component(Button.jsx) to change the background color 

import Button from "../common/Button";

const PropsDemo = () => {
    return (
        <div className="card">
            <h2>Props Demo</h2>

            <Button
                label="Click Me"
                color="#ff6b6b"
                variant="custom" 
                onClick={() => alert("Clicked Me 🔥")}
            />

            <Button
                label="Submit"
                color="#1dd1a1"
                variant="custom" 
                onClick={() => alert("Form Submitted ✅")}
            />

            <Button
                label="Delete"
                color="red"
                variant="custom" 
                onClick={() => alert("Deleted ❌")}
            />

            <Button
                label="Save"
                color="green"
                variant="custom" 
                onClick={() => alert("Saved 💾")}
            />

            <Button
                label="Edit"
                color="blue"
                variant="custom" 
                onClick={() => alert("Editing ✏️")}
            />
        </div>
    );
};

export default PropsDemo;