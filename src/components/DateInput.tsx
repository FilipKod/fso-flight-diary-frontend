import type { InputProps } from "../types";

function DateInput({ label, value, onChange }: InputProps) {
  return (
    <label style={{ display: "block" }}>
      <span>{label}</span>
      <input type="date" value={value} onChange={onChange} />
    </label>
  );
}
export default DateInput;
