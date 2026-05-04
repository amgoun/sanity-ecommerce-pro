"use client";
import { useState, useEffect, useCallback } from 'react';

export interface SearchFilters {
  query: string;
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  sortBy: string;
  page: number;
  limit: number;
}

export interface SearchResult {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  price: number;
  discountedPrice: number;
  category: string;
  brand: string;
  imgs: {
    thumbnails: string[];
    previews: string[];
  };
  averageRating: number;
  totalReviews: number;
  salesCount: number;
  stock: number;
  isOnSale: boolean;
}

export interface SearchResponse {
  products: SearchResult[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: SearchFilters;
}

export interface FilterOptions {
  categories: Array<{ title: string; slug: { current: string }; productCount: number }>;
  brands: Array<{ name: string; slug: { current: string }; productCount: number }>;
  priceRange: { min: number; max: number };
  ratings: { average: number; max: number; count: number };
}

export interface AutocompleteResult {
  suggestions: Array<{
    type: 'category' | 'brand' | 'search';
    text: string;
    value: string;
    count?: number;
    icon: string;
  }>;
  products: Array<{
    _id: string;
    title: string;
    slug: { current: string };
    price: number;
    discountedPrice: number;
    category: string;
    image: string | null;
    averageRating: number;
  }>;
}

const defaultFilters: SearchFilters = {
  query: '',
  category: '',
  brand: '',
  minPrice: 0,
  maxPrice: 999999,
  minRating: 0,
  sortBy: 'relevance',
  page: 1,
  limit: 12
};

export const useSearch = () => {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Search products
  const searchProducts = useCallback(async (searchFilters: Partial<SearchFilters> = {}) => {
    setLoading(true);
    setError(null);

    try {
      const currentFilters = { ...filters, ...searchFilters };
      
      const params = new URLSearchParams();
      Object.entries(currentFilters).forEach(([key, value]) => {
        if (value !== '' && value !== 0 && value !== defaultFilters[key as keyof SearchFilters]) {
          params.append(key, value.toString());
        }
      });

      console.log('Searching with filters:', currentFilters);
      
      const response = await fetch(`/api/search?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Search failed');
      }

      setResults(data.data);
      setFilters(currentFilters);
    } catch (err) {
      console.error('Search error:', err);
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load filter options
  const loadFilterOptions = useCallback(async () => {
    try {
      const response = await fetch('/api/search/filters');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load filter options');
      }

      setFilterOptions(data.data);
    } catch (err) {
      console.error('Filter options error:', err);
    }
  }, []);

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    
    // Reset page when filters change (except when changing page)
    if (!newFilters.page) {
      updatedFilters.page = 1;
    }
    
    setFilters(updatedFilters);
    searchProducts(updatedFilters);
  }, [filters, searchProducts]);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    searchProducts(defaultFilters);
  }, [searchProducts]);

  // Load filter options on mount
  useEffect(() => {
    loadFilterOptions();
  }, [loadFilterOptions]);

  return {
    filters,
    results,
    filterOptions,
    loading,
    error,
    searchProducts,
    updateFilters,
    resetFilters,
    loadFilterOptions
  };
};

// Autocomplete hook
export const useAutocomplete = () => {
  const [suggestions, setSuggestions] = useState<AutocompleteResult>({ suggestions: [], products: [] });
  const [loading, setLoading] = useState(false);

  const getSuggestions = useCallback(async (query: string, limit: number = 8) => {
    if (!query.trim() || query.length < 2) {
      setSuggestions({ suggestions: [], products: [] });
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams({
        q: query.trim(),
        limit: limit.toString()
      });

      const response = await fetch(`/api/search/autocomplete?${params.toString()}`);
      const data = await response.json();

      if (response.ok) {
        setSuggestions(data.data);
      } else {
        console.error('Autocomplete error:', data.error);
        setSuggestions({ suggestions: [], products: [] });
      }
    } catch (err) {
      console.error('Autocomplete error:', err);
      setSuggestions({ suggestions: [], products: [] });
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSuggestions = useCallback(() => {
    setSuggestions({ suggestions: [], products: [] });
  }, []);

  return {
    suggestions,
    loading,
    getSuggestions,
    clearSuggestions
  };
};
