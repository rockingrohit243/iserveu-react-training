import React from "react";
import Header from "./components/Header";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="content">
        <h1>Welcome to My App</h1>
        
        <p className="subtitle">React JS  feature list</p>
        <ul className="feature-list">
          <li>Declarative UI with JSX</li>
          <li>Component-based architecture</li>
          <li>Virtual DOM for efficient updates</li>
          <li>Reusable state and props patterns</li>
        </ul>
      </main>
    </div>
  );
}

export default App;