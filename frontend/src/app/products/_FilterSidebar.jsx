"use client";

import { AiOutlineSearch, AiOutlineClose } from "react-icons/ai";

const sectionHeading = "text-xs font-semibold text-white uppercase tracking-widest mb-3";

function SearchInput({ value, onChange }) {
  return (
    <div>
      <h4 className={sectionHeading}>Search</h4>
      <div className="relative">
        <AiOutlineSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search products..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search products"
          className="w-full pl-9 pr-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
          >
            <AiOutlineClose size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

function CategoryList({ categories, activeCategory, onCategoryChange }) {
  return (
    <div>
      <h4 className={sectionHeading}>Categories</h4>
      <div className="flex flex-col gap-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
              activeCategory === cat
                ? "bg-emerald-400/10 text-emerald-400 font-medium"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

function PriceRangeSlider({ priceRange, onPriceRangeChange, maxPrice }) {
  return (
    <div>
      <h4 className={sectionHeading}>Price Range</h4>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm text-gray-400">$0</span>
        <input
          type="range"
          min={0}
          max={Math.ceil(maxPrice)}
          step={10}
          value={priceRange[1]}
          onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
          aria-label="Price range"
          className="flex-1 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-emerald-400 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-emerald-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
        />
        <span className="text-sm text-gray-400 w-14 text-right">${priceRange[1]}</span>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>$0</span>
        <span>${Math.ceil(maxPrice)}</span>
      </div>
    </div>
  );
}

export default function FilterSidebar({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  maxPrice,
  hasActiveFilters,
  onReset,
  categories = ["All"],
}) {
  return (
    <div className="flex flex-col gap-6">
      <SearchInput value={searchQuery} onChange={onSearchChange} />
      <CategoryList categories={categories} activeCategory={activeCategory} onCategoryChange={onCategoryChange} />
      <PriceRangeSlider priceRange={priceRange} onPriceRangeChange={onPriceRangeChange} maxPrice={maxPrice} />
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-200 text-left"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
