"use client";
import React, { useState, useEffect } from 'react';

interface FilterOptions {
  categories: Array<{
    _id: string;
    title: string;
    slug: { current: string };
    productCount: number;
  }>;
  brands: Array<{
    _id: string;
    name: string;
    slug: { current: string };
    productCount: number;
  }>;
  priceRange: {
    min: number;
    max: number;
  };
  ratings: {
    average: number;
    counts: {
      '5star': number;
      '4star': number;
      '3star': number;
      '2star': number;
      '1star': number;
    };
  };
}

interface ActiveFilters {
  categories: string[];
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
}

interface FilterSidebarProps {
  filters: ActiveFilters;
  onFiltersChange: (filters: ActiveFilters) => void;
  className?: string;
}

const FilterSidebar = ({ filters, onFiltersChange, className = "" }: FilterSidebarProps) => {
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState({
    min: filters.minPrice || 0,
    max: filters.maxPrice || 1000
  });

  // Fetch filter options
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const response = await fetch('/api/search/filters');
        const data = await response.json();
        
        if (data.success) {
          setFilterOptions(data.data);
          // Set initial price range if not already set
          if (!filters.minPrice && !filters.maxPrice) {
            setPriceRange({
              min: data.data.priceRange.min,
              max: data.data.priceRange.max
            });
          }
        }
      } catch (error) {
        console.error('Error fetching filter options:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilterOptions();
  }, []);

  // Handle category filter change
  const handleCategoryChange = (categoryTitle: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryTitle]
      : filters.categories.filter(cat => cat !== categoryTitle);
    
    onFiltersChange({
      ...filters,
      categories: newCategories
    });
  };

  // Handle brand filter change
  const handleBrandChange = (brandName: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brandName]
      : filters.brands.filter(brand => brand !== brandName);
    
    onFiltersChange({
      ...filters,
      brands: newBrands
    });
  };

  // Handle price range change
  const handlePriceRangeChange = (min: number, max: number) => {
    setPriceRange({ min, max });
    onFiltersChange({
      ...filters,
      minPrice: min > (filterOptions?.priceRange.min || 0) ? min : null,
      maxPrice: max < (filterOptions?.priceRange.max || 1000) ? max : null
    });
  };

  // Handle rating filter change
  const handleRatingChange = (rating: number) => {
    const newRating = filters.minRating === rating ? null : rating;
    onFiltersChange({
      ...filters,
      minRating: newRating
    });
  };

  // Clear all filters
  const clearAllFilters = () => {
    const defaultPriceRange = filterOptions?.priceRange || { min: 0, max: 1000 };
    setPriceRange(defaultPriceRange);
    onFiltersChange({
      categories: [],
      brands: [],
      minPrice: null,
      maxPrice: null,
      minRating: null
    });
  };

  // Count active filters
  const activeFilterCount = filters.categories.length + 
                           filters.brands.length + 
                           (filters.minPrice !== null ? 1 : 0) + 
                           (filters.maxPrice !== null ? 1 : 0) + 
                           (filters.minRating !== null ? 1 : 0);

  if (loading) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!filterOptions) {
    return null;
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          {activeFilterCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-blue hover:text-blue-dark transition-colors"
            >
              Clear All ({activeFilterCount})
            </button>
          )}
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Categories */}
        {filterOptions.categories.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Categories</h4>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {filterOptions.categories.map((category) => (
                <label key={category._id} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category.title)}
                    onChange={(e) => handleCategoryChange(category.title, e.target.checked)}
                    className="w-4 h-4 text-blue border-gray-300 rounded focus:ring-blue focus:ring-2"
                  />
                  <span className="ml-3 text-sm text-gray-700 flex-1">
                    {category.title}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({category.productCount})
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Brands */}
        {filterOptions.brands.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Brands</h4>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {filterOptions.brands.map((brand) => (
                <label key={brand._id} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand.name)}
                    onChange={(e) => handleBrandChange(brand.name, e.target.checked)}
                    className="w-4 h-4 text-blue border-gray-300 rounded focus:ring-blue focus:ring-2"
                  />
                  <span className="ml-3 text-sm text-gray-700 flex-1">
                    {brand.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({brand.productCount})
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Price Range</h4>
          <div className="space-y-4">
            {/* Price Range Slider */}
            <div className="px-2">
              <div className="relative">
                <input
                  type="range"
                  min={filterOptions.priceRange.min}
                  max={filterOptions.priceRange.max}
                  value={priceRange.min}
                  onChange={(e) => handlePriceRangeChange(parseInt(e.target.value), priceRange.max)}
                  className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                />
                <input
                  type="range"
                  min={filterOptions.priceRange.min}
                  max={filterOptions.priceRange.max}
                  value={priceRange.max}
                  onChange={(e) => handlePriceRangeChange(priceRange.min, parseInt(e.target.value))}
                  className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>
            </div>
            
            {/* Price Range Display */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">$</span>
                <input
                  type="number"
                  value={priceRange.min}
                  onChange={(e) => handlePriceRangeChange(parseInt(e.target.value) || 0, priceRange.max)}
                  className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue"
                />
              </div>
              <span className="text-gray-400">to</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">$</span>
                <input
                  type="number"
                  value={priceRange.max}
                  onChange={(e) => handlePriceRangeChange(priceRange.min, parseInt(e.target.value) || 1000)}
                  className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Customer Rating</h4>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.minRating === rating}
                  onChange={() => handleRatingChange(rating)}
                  className="w-4 h-4 text-blue border-gray-300 focus:ring-blue focus:ring-2"
                />
                <div className="ml-3 flex items-center">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">& Up</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #010101;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider-thumb::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #010101;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default FilterSidebar;