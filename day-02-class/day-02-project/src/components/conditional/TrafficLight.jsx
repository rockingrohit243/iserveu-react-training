const TrafficLight = ({ color }) => {
  const getMessage = () => {
    switch (color) {
      case "red":
        return "Stop 🚫";
      case "yellow":
        return "Slow Down ⚠️";
      case "green":
        return "Go ✅";
      default:
        return "";
    }
  };

  return (
    <div className="card">
      <h2>Traffic Light</h2>

      {/* Traffic Lights */}
      <div className="light-box">
        <div className={`signal-light red ${color === "red" ? "active" : ""}`} />
        <div className={`signal-light yellow ${color === "yellow" ? "active" : ""}`} />
        <div className={`signal-light green ${color === "green" ? "active" : ""}`} />
      </div>

      {/* Message */}
      <p style={{ marginTop: "10px", fontWeight: "500" }}>
        {getMessage()}
      </p>
    </div>
  );
};

export default TrafficLight;