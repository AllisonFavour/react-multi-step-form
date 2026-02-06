
import "./SuccessStep.css";
import NovacrustLogo from "../../../../assets/icons/novacrust-logo.svg";
import SuccessCheckCircle from "../../../../assets/icons/check-circle.svg";
import CopyIcon from "../../../../assets/icons/copy.svg";

function SuccessStep({ transactionId, onGoHome }) {
  const copyToClibBoard = (text) => navigator.clipboard.writeText(text);

  return (
    <div className="success-step">
      {/* brand logo */}
      <div className="success-brand">
        <img src={NovacrustLogo} alt="Novacrust Logo" />
      </div>

      {/* icon */}
      <div className="success-icon">
        <img src={SuccessCheckCircle} alt="Success Check Circle" />
      </div>

      {/* message */}
      <h2>Your transaction is processing.</h2>
      <p>The recipient will receive it shortly.</p>

      {/* transaction ID */}
      <div className="success-transaction">
        <span>Transaction ID</span>

        <div className="success-transaction__value">
          <strong>{transactionId}</strong>
          <img
            src={CopyIcon}
            className="copy-icon"
            alt="Copy Icon"
            onClick={copyToClibBoard}
          />
        </div>
      </div>

      {/* cta */}
      <button type="button" className="home-btn" onClick={onGoHome}>
        Go back home
      </button>
    </div>
  );
}

export default SuccessStep;
