const Button = ({ label, color, onClick, variant }) => {
    return (
        <button
            className={`button ${variant === "custom" ? "custom-btn" : ""}`}
            style={variant === "custom" ? { background: color } : {}}
            onClick={onClick}
        >
            {label}
        </button>
    );
};

export default Button;