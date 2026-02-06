import { useEffect, useRef, useState } from "react";
import "./SelectDropdown.css";
import CaretDownIcon from "../../../assets/icons/caret-down.svg";

function SelectDropdown({ value, options, placeholder = "Select an option", onChange }) {
  const [open, setOpen] = useState(false);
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

  return (
    <div className="select-dropdown" ref={ref}>
      {/* Trigger */}
      <button
        type="button"
        className="select-dropdown__trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="select-dropdown__value">
          {selected ? selected.label : placeholder}
        </span>

        <img
          src={CaretDownIcon}
          alt=""
          aria-hidden="true"
          className={`select-dropdown__caret ${open ? "open" : ""}`}
        />
      </button>

      {/* Panel */}
      {open && (
        <div className="select-dropdown__panel">
          <ul className="select-dropdown__list">
            {options.map((option) => (
              <li
                key={option.id}
                className="select-dropdown__item"
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
              >
                {option.icon && (
                  <img
                    src={option.icon}
                    alt=""
                    className="select-dropdown__icon"
                  />
                )}
                <span>{option.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SelectDropdown;
