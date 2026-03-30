import React from "react";
import "../../styles/Profile.css";
import Rohit from "../../assets/Rohit.jpg";

function ProfileCard() {
    return (
        <div className="profile-card">
            <img
                src={Rohit}
                alt="profile"
                className="avatar"
            />

            <h2>Rohit Sen</h2>
            <p className="role">Java Developer </p>

            <p className="desc">
                Passionate about building modern web applications with React & Vite.
            </p>

            <button>Connect</button>
        </div>
    );
}

export default ProfileCard;