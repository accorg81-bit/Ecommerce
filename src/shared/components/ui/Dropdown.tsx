import type { DropdownProps } from "@shared/types/types";
import React, { useState, useRef, useEffect } from "react";

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSelect = (selectedValue: string) => {
    onChange(selectedValue);
    setIsOpen(false);
    setSearchTerm(""); 
  };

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

  // Filter options
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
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
          {value
            ? options.find((opt) => opt.value === value)?.label || placeholder
            : placeholder}
        </button>

        {isOpen && (
          <div className="mt-1 w-full bg-white border text-gray-800 border-gray-300 rounded-md shadow-lg">
            {/* 🔍 Search Input */}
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
                    className="py-2 px-3 text-md text-gray-800 hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleSelect(option.value)}
                  >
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

export default Dropdown;
