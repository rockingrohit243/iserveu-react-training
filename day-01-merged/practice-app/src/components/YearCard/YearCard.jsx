import React from "react";
import "../../styles/YearCard.css";

function YearCard() {
    const year = new Date().getFullYear();

    return (
        <div className="year-card">
            <h2>Current Year</h2>
            <h1>{year}</h1>
            <p>Crafted by Rohit Sen 🚀</p>
        </div>
    );
}

export default YearCard;