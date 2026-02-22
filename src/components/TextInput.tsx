import type { InputProps } from "../types";

function TextInput({ label, value, onChange }: InputProps) {
  return (
    <label style={{ display: "block" }}>
      <span>{label}</span>
      <input type="text" value={value} onChange={onChange} />
    </label>
  );
}
export default TextInput;
