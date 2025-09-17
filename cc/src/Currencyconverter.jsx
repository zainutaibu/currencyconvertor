// src/Currencyconverter.jsx
import React, { useEffect, useState } from "react";
import CurrencyDropdown from "./CurrencyDropdown";
import { HiArrowsRightLeft } from "react-icons/hi2";

const CurrencyConverter = () => {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [amount, setAmount] = useState("");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Load currency list
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const res = await fetch("https://api.frankfurter.app/currencies");
        const data = await res.json();
        setCurrencies(Object.keys(data));
      } catch (error) {
        console.error("Error fetching currencies:", error);
      }
    };
    fetchCurrencies();
  }, []);

  // Convert currency
  const convertCurrency = async () => {
    if (!amount) return;
    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );
      const data = await res.json();
      setConvertedAmount(data.rates[toCurrency]);
    } catch (error) {
      console.error("Error converting currency:", error);
    }
  };

  // Swap currencies
  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setConvertedAmount(null);
  };

  // Handle Favorites
  const toggleFavorite = (currency) => {
    if (favorites.includes(currency)) {
      setFavorites(favorites.filter((fav) => fav !== currency));
    } else {
      setFavorites([...favorites, currency]);
    }
  };

  const isFavorite = (currency) => favorites.includes(currency);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Currency Converter
        </h2>

        <div className="flex justify-between items-center mb-4">
          {/* From Dropdown */}
          <CurrencyDropdown
            label="From"
            currencies={currencies}
            selectedCurrency={fromCurrency}
            onChange={setFromCurrency}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
          />

          {/* Swap Button */}
          <button
            onClick={swapCurrencies}
            className="p-2 bg-gray-200 rounded-full mx-2 hover:bg-gray-300"
          >
            <HiArrowsRightLeft size={20} />
          </button>

          {/* To Dropdown */}
          <CurrencyDropdown
            label="To"
            currencies={currencies}
            selectedCurrency={toCurrency}
            onChange={setToCurrency}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
          />
        </div>

        {/* Amount Input */}
        <div className="mb-4">
          <label className="block text-gray-700">Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-2 border rounded shadow-sm mt-1"
          />
        </div>

        {/* Convert Button */}
        <button
          onClick={convertCurrency}
          className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
        >
          Convert
        </button>

        {/* Converted Amount */}
        {convertedAmount && (
          <div className="mt-4 text-green-600 font-bold text-center">
            Converted Amount: {convertedAmount} {toCurrency}
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
