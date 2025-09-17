// src/CurrencyDropdown.jsx
import React from "react";
import { HiOutlineStar, HiStar } from "react-icons/hi2";

const CurrencyDropdown = ({
  currencies = [],               // currencies array
  selectedCurrency,              // jo select hai
  onChange,                      // select change handler
  isFavorite,                    // check favorite function
  toggleFavorite,                // toggle favorite function
  label                          // "From" ya "To"
}) => {
  return (
    <div className="flex flex-col items-start">
      {/* Label */}
      {label && (
        <label className="mb-1 text-gray-700 font-medium">{label}</label>
      )}

      {/* Select + Favorite Button */}
      <div className="flex items-center">
        <select
          value={selectedCurrency}
          onChange={(e) => onChange(e.target.value)}
          className="p-2 border rounded shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        {/* Favorite Star */}
        {toggleFavorite && isFavorite && (
          <button
            onClick={() => toggleFavorite(selectedCurrency)}
            className="ml-2 text-yellow-500"
          >
            {isFavorite(selectedCurrency) ? (
              <HiStar size={20} />
            ) : (
              <HiOutlineStar size={20} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default CurrencyDropdown;
