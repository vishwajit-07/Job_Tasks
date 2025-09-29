import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim()) {
      onSearch(city);
      setCity("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="flex justify-center mt-6">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Enter city name..."
        className="w-full max-w-md px-4 py-3 rounded-l-2xl bg-white text-gray-800 placeholder-gray-500 focus:outline-none shadow-md"
      />
      <button
        onClick={handleSearch}
        className="bg-yellow-400 text-gray-900 px-6 rounded-r-2xl font-semibold hover:bg-yellow-300 transition shadow-md"
      >
        Search
      </button>
    </div>
  );
}
