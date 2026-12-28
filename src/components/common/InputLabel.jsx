export default function InputLabel({
  name = "username",
  label,
  type = "text",
  defaultValue,
  value,
  onChange,
  placeholder,
}) {
  const id = useId();
  return (
    <div className="compact-field">
      <label htmlFor={id} className={placeholder ? "sr-only" : undefined}>
        {label || placeholder || name}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        {...(value == undefined ? { defaultValue } : { value })}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}
import { useId } from "react";
