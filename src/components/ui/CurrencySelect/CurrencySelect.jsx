import { useEffect, useRef, useState } from "react";
import "./CurrencySelect.css";
import CaretDownImage from '../../../assets/icons/caret-down.svg';

function CurrencySelect({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef(null);

  // close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = options.find((o) => o.id === value);

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="currency-select" ref={ref}>
      {/* Trigger button */}
      <button
        type="button"
        className="currency-select__trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected?.icon && (
          <img src={selected.icon} alt="" className="currency-select__icon" />
        )}
        <span>{selected?.short}</span>
        <img className="currency-select__chevron" src={CaretDownImage} alt="Caret Down" />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="currency-select__dropdown">
          <div className="currency-select__search">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <ul className="currency-select__list">
            {filteredOptions.map((option) => (
              <li
                key={option.id}
                className="currency-select__item"
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                  setSearch("");
                }}
              >
                <img src={option.icon} alt="" />
                <span>{option.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}


export default CurrencySelect;