import React, { useState, useRef, useEffect } from "react";
import { MapPinIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";

const popularSearches = [
  "Salon Services",
  "Therapy",
  "Yoga",
  "Nutrition",
  "Coaching",
  "Fitness Training",
  "Ayurveda",
  "Mental Wellness",
];

function SearchBar() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);

  const handleChange = (e) => {
    const input = e.target.value;
    setQuery(input);

    if (input.length > 0) {
      const matches = popularSearches.filter((service) =>
        service.toLowerCase().includes(input.toLowerCase())
      );
      setFiltered(matches);
    } else {
      setFiltered([]);
    }
  };

  const handleSelect = (value) => {
    setQuery(value);
    setFiltered([]);
    setShowDropdown(false);

    setRecentSearches((prev) => {
      const updated = [value, ...prev.filter((item) => item !== value)];
      return updated.slice(0, 5);
    });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto bg-white rounded-full shadow-lg"
      style={{ width: "90%", maxWidth: "90%" }}
    >
      <div className="flex items-center px-4 sm:px-6 py-2 sm:py-3">
        <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 mr-1 sm:mr-2" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => setShowDropdown(true)}
          placeholder="Search services..."
          className="flex-grow outline-none text-gray-800 bg-transparent text-xs sm:text-base"
        />
        <div className="flex items-center gap-1 text-gray-500 border-l border-gray-300 pl-2 sm:pl-3 ml-2 sm:ml-3">
          <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="text-xs sm:text-sm">Gurugram, India</span>
        </div>
      </div>

      {showDropdown && (
        <div
          style={{
            width: "100%",
            maxHeight: "342px",
            overflowY: "auto",
            position: "absolute",
            top: "100%",
            left: 0,
            background: "#fff",
            borderBottomLeftRadius: "20px",
            borderBottomRightRadius: "20px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            padding: "16px",
            zIndex: 1000,
          }}
        >
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="mb-4">
              <h4 className="text-gray-500 text-sm mb-2">Recent Searches</h4>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((item, idx) => (
                  <span
                    key={idx}
                    onClick={() => handleSelect(item)}
                    className="bg-gray-100 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Popular Searches */}
          <div>
            <h4 className="text-gray-500 text-sm mb-2">Popular Searches</h4>
            <div className="flex flex-wrap gap-2">
              {(filtered.length > 0 ? filtered : popularSearches).map(
                (item, idx) => (
                  <span
                    key={idx}
                    onClick={() => handleSelect(item)}
                    className="bg-gray-100 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-gray-200"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          div[ref] {
            width: 70% !important;
            max-width: 70% !important;
          }
        }
      `}</style>
    </div>
  );
}

export default SearchBar;
