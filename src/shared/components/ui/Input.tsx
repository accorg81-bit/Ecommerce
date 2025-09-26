import type { InputProps } from "@shared/types/types";

const Input: React.FC<InputProps> = ({
  id,
  label,
  type = "text",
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
        <span className="label-text text-gray-700 font-medium text-[0.975rem mb-1">
          {label}
        </span>
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`input w-full text-lg text-gray-700 p-3 rounded-md bg-gray-200 focus:outline-none focus:border-primary ${
          errors[name] ? "input-error" : ""
        } ${className}`}
        {...register(name, {
          required: required ? `${label} is required` : false,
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

export default Input;
