import "./Button.css";

function Button({ children, type = "button", disabled, onClick }) {
  return (
    <button
      type={type}
      className="primary-button"
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
