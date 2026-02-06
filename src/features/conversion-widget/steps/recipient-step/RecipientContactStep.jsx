import Button from "../../../../components/ui/Button/Button";
import FormStepHeader from "../../../form-step-header/FormStepHeader";
import "./RecipientContactStep.css";

// Example country code options (can be expanded)
const COUNTRY_CODES = [
  { label: "+234 🇳🇬", value: "+234" },
  { label: "+1 🇺🇸", value: "+1" },
];

function RecipientContactStep({
  recipientEmail,
  recipientPhone,
  countryCode,
  onEmailChange,
  onPhoneChange,
  onCountryCodeChange,
  onBack,
  onNext,
}) {
  return (
    <>
      {/* header */}
      <FormStepHeader
        title="Recipient details"
        onBack={onBack}
        showBack={true}
      />


      {/* card */}
      <div className="conversion-form__card recipient-contact">
        {/* email */}
        <div className="form-group">
          <label htmlFor="recipientEmail">Recipient email</label>
          <input
            type="email"
            placeholder="Enter recipient email"
            value={recipientEmail}
            onChange={(e) => onEmailChange(e.target.value)}
          />
        </div>

        {/* Phone with country code select */}
        <div className="form-group">
          <label htmlFor="recipientPhone">Recipient phone number</label>
          <div className="phone-row">
            <input
              type="text"
              className="country-code"
              value={countryCode}
              onChange={(e) => onCountryCodeChange(e.targte.value)}
            />

            <input
              type="tel"
              placeholder="000 - 000 - 0000"
              className="phone-input"
              value={recipientPhone}
              onChange={(e) => onPhoneChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Button disabled={!recipientEmail || !recipientPhone} onClick={onNext}>
        Next
      </Button>
    </>
  );
}

export default RecipientContactStep;
