"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/sanity/lib/image';
import { useModalContext } from '@/app/context/QuickViewModalContext';
import { useQuickViewStore } from '@/stores/quickViewStore';
import { ecommerceToasts } from '@/lib/toast';

interface SearchSuggestion {
  products: Array<{
    _id: string;
    title: string;
    slug: { current: string };
    price: number;
    discountedPrice?: number;
    category: string;
    image?: any;
  }>;
  categories: Array<{
    _id: string;
    title: string;
    slug: { current: string };
    image?: any;
  }>;
  brands: Array<{
    _id: string;
    name: string;
    slug: { current: string };
    logo?: any;
  }>;
}

interface SearchInputProps {
  placeholder?: string;
  className?: string;
  showSuggestions?: boolean;
  onSearch?: (query: string) => void;
}

const SearchInput = ({ 
  placeholder = "Search products...", 
  className = "",
  showSuggestions = true,
  onSearch
}: SearchInputProps) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion>({
    products: [],
    categories: [],
    brands: []
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();
  const { openModal } = useModalContext();
  const { updateQuickView } = useQuickViewStore();

  // Handle product quick view (same as ProductItem component)
  const handleProductQuickView = (product: any) => {
    // Convert search suggestion format to Product format
    const productData = {
      id: product._id,
      _id: product._id,
      title: product.title,
      slug: product.slug,
      price: product.price,
      discountedPrice: product.discountedPrice || product.price,
      category: product.category,
      imgs: {
        thumbnails: product.image ? [urlFor(product.image).width(300).height(300).url()] : [],
        previews: product.image ? [urlFor(product.image).width(600).height(600).url()] : []
      },
      reviews: 0, // Default values for missing fields
      averageRating: 0,
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.',
      stock: 1
    };
    
    // Update the quick view store (same as ProductItem does)
    updateQuickView(productData);
    
    // Open the quick view modal
    openModal();
    
    // Close dropdown
    setShowDropdown(false);
  };

  // Fetch suggestions
  const fetchSuggestions = async (searchQuery: string) => {
    if (!searchQuery || searchQuery.length < 2) {
      setSuggestions({ products: [], categories: [], brands: [] });
      setShowDropdown(false);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(searchQuery)}&limit=5`);
      const data = await response.json();
      
      if (data.success) {
        setSuggestions(data.data);
        setShowDropdown(true);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      ecommerceToasts.searchError();
    } finally {
      setLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      if (showSuggestions) {
        fetchSuggestions(query);
      }
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, showSuggestions]);

  // Handle search submission
  const handleSearch = (searchQuery: string = query) => {
    if (!searchQuery.trim()) return;
    
    setShowDropdown(false);
    
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const totalItems = suggestions.products.length + suggestions.categories.length + suggestions.brands.length;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < totalItems - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex === -1) {
          handleSearch();
        } else {
          // Handle selection of suggested item
          // Implementation depends on which item is selected
          handleSearch();
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalSuggestions = suggestions.products.length + suggestions.categories.length + suggestions.brands.length;

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (query.length >= 2 && totalSuggestions > 0) {
              setShowDropdown(true);
            }
          }}
          placeholder={placeholder}
          className="w-full px-5 py-2.5 pr-12 text-sm border border-gray-3 rounded-full focus:outline-none focus:ring-2 focus:ring-dark/10 focus:border-gray-4 bg-gray-1 placeholder:text-dark-4 text-dark"
        />
        
        {/* Search Button */}
        <button
          onClick={() => handleSearch()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-dark-4 hover:text-dark transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        {/* Loading Indicator */}
        {loading && (
          <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-dark border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && showSuggestions && totalSuggestions > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          
          {/* Product Suggestions */}
          {suggestions.products.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                Products
              </div>
              {suggestions.products.map((product, index) => (
                <button
                  key={product._id}
                  onClick={() => handleProductQuickView(product)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                >
                  {product.image && (
                    <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={urlFor(product.image).width(40).height(40).url()}
                        alt={product.title}
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-900 truncate">
                      {product.title}
                    </div>
                    <div className="text-xs text-gray-500">
                      {product.category}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-blue">
                    ${(product.discountedPrice || product.price).toFixed(2)}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Category Suggestions */}
          {suggestions.categories.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                Categories
              </div>
              {suggestions.categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/search?category=${encodeURIComponent(category.title)}`}
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-blue" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="font-medium text-sm text-gray-900">
                    {category.title}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Brand Suggestions */}
          {suggestions.brands.length > 0 && (
            <div className="p-2 border-t border-gray-100">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                Brands
              </div>
              {suggestions.brands.map((brand) => (
                <Link
                  key={brand._id}
                  href={`/search?brand=${encodeURIComponent(brand.name)}`}
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    {brand.logo ? (
                      <Image
                        src={urlFor(brand.logo).width(32).height(32).url()}
                        alt={brand.name}
                        width={32}
                        height={32}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="font-medium text-sm text-gray-900">
                    {brand.name}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* View All Results */}
          {query && (
            <div className="p-2 border-t border-gray-100">
              <button
                onClick={() => handleSearch()}
                className="w-full p-3 text-left text-sm font-medium text-blue hover:bg-blue/5 rounded-lg transition-colors"
              >
                View all results for "{query}"
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchInput;