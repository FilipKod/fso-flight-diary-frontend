import type { RadioInputProps } from "../types";

function RadioInput({ options, label, onChange, selected }: RadioInputProps) {
  return (
    <div>
      <span style={{ marginRight: "15px" }}>{label}</span>
      {options.map((value) => (
        <label key={value}>
          <span>{value}</span>
          <input
            type="radio"
            value={value}
            onChange={onChange}
            checked={selected === value}
          />
        </label>
      ))}
    </div>
  );
}
export default RadioInput;
