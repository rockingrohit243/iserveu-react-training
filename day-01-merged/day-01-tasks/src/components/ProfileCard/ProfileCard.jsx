import "../../styles/ProfileCard.css";
import profile from "../../assets/Rohit.jpg";

function ProfileCard() {
    return (
        <div className="profile-card">
            <img src={profile} alt="Rohit" className="avatar" />

            <h2>Rohit Sen</h2>
            <p className="role">React Developer 🚀</p>

            <p className="desc">
                Passionate about building modern web apps
            </p>
        </div>
    );
}

export default ProfileCard;