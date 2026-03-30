import React from "react";
import "../styles/YearCard.css";

function YearCard() {
    const year = new Date().getFullYear();

    return (
        <div className="year-container">
            <div className="year-card">
                <h1 className="title"> Current Year</h1>
                <h2 className="year">{year}</h2>
                <p className="subtitle">Developed by Rohit</p>
            </div>
        </div>
    );
}

export default YearCard;