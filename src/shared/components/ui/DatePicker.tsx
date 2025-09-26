import type { DatePickerProps } from "@shared/types/types";

const DatePicker: React.FC<DatePickerProps> = ({
  id,
  label,
  register,
  name,
  errors,
  required = false,
  className = "",
}) => {
  return (
    <div className="form-control w-full">
      <label className="label" htmlFor={id}>
        <span className="label-text text-gray-700 font-medium text-[0.975rem]">
          {label}
        </span>
      </label>
      <input
        id={id}
        type="date"
        className={`input input-bordered w-full text-lg p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-gray-200 text-gray-700 ${
          errors[name] ? "input-error" : ""
        } ${className}`}
        {...register(name, {
          required: required ? `${label} is required` : false,
        })}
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

export default DatePicker;
