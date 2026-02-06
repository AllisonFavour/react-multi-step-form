import Button from "../../../../components/ui/Button/Button";
import FormStepHeader from "../../../form-step-header/FormStepHeader";
import "./RecipientBankStep.css";

function RecipientBankStep({
  bank,
  accountNumber,
  accountName,
  onBankChange,
  onAccountChange,
  onBack,
  onNext,
}) {
  return (
    <>
      {/* header */}
      <FormStepHeader title="Recipient bank details" onBack={onBack} />

      <div className="conversion-form__card recipient-bank">
        <div className="form-group">
          <label htmlFor="bank">Bank</label>
          <input
            type="text"
            placeholder="Select Bank"
            value={bank}
            onChange={(e) => onBankChange(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="accountNumber">Account number</label>
          <input
            type="text"
            placeholder="000 - 000 - 0000"
            value={accountNumber}
            onChange={(e) => onAccountChange(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="accountName">Account name</label>
          <input
            type="text"
            placeholder="Account name will appear here"
            value={accountName}
            disabled
          />
        </div>
      </div>

      <Button disabled={!bank || !accountNumber} onClick={onNext}>
        Next
      </Button>
    </>
  );
}

export default RecipientBankStep;
