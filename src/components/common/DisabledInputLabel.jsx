export default function DisabledInputLabel({
  id = "username",
  label = id,
  type = "text",
  defaultValue = "",
}) {
  return (
    <div className="compact-field">
      <label htmlFor={id}>{label}</label>
      <input
        disabled
        id={id}
        type={type}
        name={id}
        defaultValue={defaultValue}
      />
    </div>
  );
}
