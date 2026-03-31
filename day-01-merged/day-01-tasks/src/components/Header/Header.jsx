import React from "react";
import "../../styles/Header.css";

function Header() {
    return (
        <nav className="navbar">
            <div className="left">
                <div className="logo">Rohit Sen</div>
                <ul className="nav-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

            <div className="top-right">
                <span>🟢 Online</span>
                <span className="extra-item">Login</span>
                <span className="extra-item">Sign Up</span>
            </div>
        </nav>
    );
}

export default Header;