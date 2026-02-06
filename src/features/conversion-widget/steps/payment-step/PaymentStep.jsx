import FormStepHeader from "../../../form-step-header/FormStepHeader";
import Button from "../../../../components/ui/Button/Button";
import CopyIcon from "../../../../assets/icons/copy.svg";
import InfoIcon from "../../../../assets/icons/info.svg";
import "./PaymentStep.css";

function PaymentStep({
  payAmount,
  payCurrency,
  payFrom,
  walletAddress,
  onBack,
  onConfirm,
}) {
  const copyToClipboard = (text) => navigator.clipboard.writeText(text);

  return (
    <>
      <div className="payment-step">
        {/* header */}
        <FormStepHeader
          title={
            <>
              Send <span className="uppercase">{payCurrency}</span> to the
              address below
            </>
          }
          onBack={onBack}
          showBack={true}
        />

        {/* wallet address */}
        <div className="payment-address">
          <span className="payment-address__value">{walletAddress}</span>

          <button
            type="button"
            className="payment-address__copy"
            onClick={copyToClipboard}
          >
            <img src={CopyIcon} alt="Copy" />
          </button>
        </div>

        {/* details */}
        <div className="conversion-form__card">
          <div className="payment-row">
            <span>Amount to send</span>
            <strong className="uppercase">
              {payAmount} {payCurrency}
            </strong>
          </div>

          <div className="payment-row">
            <span>Network</span>
            <strong className="uppercase">{payCurrency}</strong>
          </div>

          <div className="payment-row">
            <span>Wallet</span>
            <strong className="capitalize">{payFrom || "Other"}</strong>
          </div>
        </div>

        {/* warning */}
        <div className="payment-warning">
          <img src={InfoIcon} alt="Info Icon" />
          <div>
            Only send <span className="uppercase">{payCurrency}</span> using the 
            {' '} <span className="uppercase">{payCurrency}</span> network. Sending assets on the wrong network may
            result in permanent loss.
          </div>
        </div>

        <Button onClick={onConfirm}>I have sent it</Button>
      </div>
    </>
  );
}

export default PaymentStep;
