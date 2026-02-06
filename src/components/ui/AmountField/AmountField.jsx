import CurrencySelect from "../CurrencySelect/CurrencySelect";
import "./AmountField.css";

function AmountField({ label, value, onChange, currency, onCurrencyChange, currencyOptions }) {
  return (
    <div className="amount-field">
      <span className="amount-field__label">{label}</span>

      <div className="amount-field__control">
        <input
          type="number"
          className="amount-field__input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
        />

        <CurrencySelect 
          value={currency}
          options={currencyOptions}
          onChange={onCurrencyChange}
        />
      </div>
    </div>
  );
}

export default AmountField;
