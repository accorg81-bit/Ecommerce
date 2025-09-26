import type { MultiSelectDropdownProps } from "@shared/types/types";
import React, { useState, useRef, useEffect } from "react";

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  id,
  label,
  options,
  values,
  onChange,
  placeholder = "Select options",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle selection
  const toggleOption = (optionValue: string) => {
    if (values.includes(optionValue)) {
      onChange(values.filter((v) => v !== optionValue));
    } else {
      onChange([...values, optionValue]);
    }
  };

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className="block text-md font-medium text-gray-500 mb-1"
        >
          {label}
        </label>
      )}

      <div>
        <button
          type="button"
          id={id}
          className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left text-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {values.length > 0
            ? options
                .filter((opt) => values.includes(opt.value))
                .map((opt) => opt.label)
                .join(", ")
            : placeholder}
        </button>

        {isOpen && (
          <div className="mt-1 w-full bg-white border text-gray-800 border-gray-300 rounded-md shadow-lg">
            {/* 🔍 Search */}
            <div className="p-2">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-1 px-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                autoFocus
              />
            </div>

            {/* Options */}
            <ul className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <li className="py-2 px-3 text-gray-500">No options found</li>
              ) : (
                filteredOptions.map((option) => (
                  <li
                    key={option.value}
                    className="flex items-center py-2 px-3 text-md text-gray-800 hover:bg-gray-100 cursor-pointer"
                    onClick={() => toggleOption(option.value)}
                  >
                    <input
                      type="checkbox"
                      checked={values.includes(option.value)}
                      onChange={() => toggleOption(option.value)}
                      className="mr-2"
                    />
                    {option.label}
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSelectDropdown;
