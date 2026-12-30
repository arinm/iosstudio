import { useId } from "react";

type Props<T extends string | number> = {
  legend: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
};

/** A row of radio buttons drawn as one segmented control. */
export default function Choice<T extends string | number>({ legend, value, onChange, options }: Props<T>) {
  const name = useId();
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div>
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" name={name} checked={option.value === value} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
