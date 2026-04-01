
import { useContext } from "react";
import { ThemeContext } from "./components/hooks/ThemeContext";
import Home from "./components/Pages/Home";
import "./styles/Global.css";

function App() {
  const { dark } = useContext(ThemeContext);
  return (
    <div className={dark ? "dark" : "light"}>
      <Home />
    </div>
  );
}

export default App;