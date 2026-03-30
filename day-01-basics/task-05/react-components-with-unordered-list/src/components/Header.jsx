import React from "react";
import "../styles/Header.css";
import Rohit from "../assets/rohit.jpg";

function Header() {
    return (
        <nav className="navbar">
            <div className="logo">
                <img src={Rohit} alt="Rohit Sen" className="logo-image" />
                Rohit Sen
            </div>

            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </nav>
    );
}

export default Header;