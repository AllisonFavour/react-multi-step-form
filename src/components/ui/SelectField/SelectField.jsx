import "./SelectField.css";
import SelectDropdown from "../SelectDropdown/SelectDropdown";

function SelectField({ label, value, options, onChange }) {
  return (
    <div className="select-field">
      <label className="select-field__label">{label}</label>

      <SelectDropdown
        value={value}
        options={options}
        onChange={onChange}
      />
    </div>
  );
}

export default SelectField;
