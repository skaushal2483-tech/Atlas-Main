import { useState, useEffect, useRef } from "react";
import "../../styles/store/StoreFilters.css";

const filterOptions = {
  category: [
    "All Products",
    "Apparel",
    "Weights",
    "Equipment",
    "Accessories",
    "Recovery",
    "Nutrition",
  ],

  price: [
    "All Prices",
    "Under ₹500",
    "₹500 - ₹1,000",
    "₹1,000 - ₹2,500",
    "Above ₹2,500",
  ],
};

function FilterDropdown({ label, options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="store-filter-dropdown" ref={dropdownRef}>
      <span className="store-filter-label">{label}</span>

      <button
        type="button"
        className="store-filter-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
      >
        <span>{value}</span>

        <span className={`store-filter-arrow ${isOpen ? "open" : ""}`}>
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="store-filter-menu">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={`store-filter-option ${
                value === option ? "active" : ""
              }`}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
            >
              <span>{option}</span>
              {value === option && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StoreFilters({
  category,
  setCategory,
  priceRange,
  setPriceRange,
  resetFilters,
}) {
  const hasActiveFilters =
    category !== "All Products" || priceRange !== "All Prices";

  return (
    <section className="store-filters">
      <h3 className="store-filters-heading">Filters</h3>

      <div className="store-filters-controls">
        <FilterDropdown
          label="CATEGORY"
          options={filterOptions.category}
          value={category}
          onChange={setCategory}
        />

        <FilterDropdown
          label="PRICE RANGE"
          options={filterOptions.price}
          value={priceRange}
          onChange={setPriceRange}
        />

        {hasActiveFilters && (
          <button
            type="button"
            className="store-filters-reset"
            onClick={resetFilters}
          >
            Reset filters ↺
          </button>
        )}
      </div>
    </section>
  );
}

export default StoreFilters;