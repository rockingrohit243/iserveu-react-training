import React from "react";
import "./styles/Global.css";
import Header from "./components/Header/Header";
import HelloCard from "./components/HelloCard/HelloCard";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import YearCard from "./components/YearCard/YearCard";

function App() {
  return (
    <div>
      <Header />
      <div className="container">
        <h1 className="main-title">React Day 01 Showcase</h1>

        <div className="intro-section">
          <h2>Websites Using React</h2>

          <ul className="tech-list">
            <li>
              <span className="site">🎬 Netflix</span>
              <span className="desc">Movie Card / Thumbnail Card</span>
            </li>

            <li>
              <span className="site">📸 Instagram</span>
              <span className="desc">Story Card / Post Feed</span>
            </li>

            <li>
              <span className="site">💬 WhatsApp Web</span>
              <span className="desc">Chat List</span>
            </li>
          </ul>
        </div>

        <div className="grid">
          <ProfileCard />
          <HelloCard />
          <YearCard />
        </div>
      </div>
    </div>
  );
}

export default App;