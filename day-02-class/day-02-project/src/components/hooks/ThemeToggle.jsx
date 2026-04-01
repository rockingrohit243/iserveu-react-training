import useTheme from "./useTheme";

const ThemeToggle = () => {
    const { dark, toggleTheme } = useTheme();
    console.log("Theme:", dark); // 👈 add this

    return (
        <div className="card">
            <h2>Theme Context</h2>

            <p>{dark ? "Dark Mode 🌙" : "Light Mode ☀️"}</p>

            <button className="button" onClick={toggleTheme}>
                Toggle Theme
            </button>
        </div>
    );
};

export default ThemeToggle;