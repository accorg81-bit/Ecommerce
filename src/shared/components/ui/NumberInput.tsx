import type { NumberInputProps } from "@shared/types/types"; 

const NumberInput: React.FC<NumberInputProps> = ({
  id,
  label,
  placeholder = "",
  register,
  name,
  errors,
  required = false,
  className = "",
  disabled = false,
}) => {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text text-gray-700 font-medium text-[0.975rem]">
          {label}
        </span>
      </label>
      <input
        id={id}
        type="number"
        placeholder={placeholder}
        className={`input w-full text-lg text-gray-700 p-3 rounded-md bg-gray-200 focus:outline-none focus:border-primary ${
          errors[name] ? "input-error" : ""
        } ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        {...register(name, {
          required: required ? `${label} is required` : false,
          valueAsNumber: true, 
        })}
        disabled={disabled}
      />
      {errors[name] && (
        <label className="label">
          <span className="label-text-alt text-error text-sm">
            {errors[name]?.message as string}
          </span>
        </label>
      )}
    </div>
  );
};

export default NumberInput;