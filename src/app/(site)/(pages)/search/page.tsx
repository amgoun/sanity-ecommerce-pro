"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Breadcrumb from '@/components/Common/Breadcrumb';
import ProductItem from '@/components/Common/ProductItem';
import FilterSidebar from '@/components/Search/FilterSidebar';
import SearchInput from '@/components/Search/SearchInput';
import { Product } from '@/types/product';

interface SearchResults {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  filters: {
    query: string;
    category: string;
    brand: string;
    minPrice: number | null;
    maxPrice: number | null;
    minRating: number | null;
    sortBy: string;
  };
}

interface ActiveFilters {
  categories: string[];
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
}

const SearchPageContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<ActiveFilters>({
    categories: [],
    brands: [],
    minPrice: null,
    maxPrice: null,
    minRating: null
  });

  // Get search query from URL
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const brandParam = searchParams.get('brand') || '';

  // Initialize filters from URL params
  useEffect(() => {
    const initialFilters: ActiveFilters = {
      categories: categoryParam ? [categoryParam] : [],
      brands: brandParam ? [brandParam] : [],
      minPrice: searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : null,
      maxPrice: searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : null,
      minRating: searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : null
    };
    setFilters(initialFilters);
    setSortBy(searchParams.get('sortBy') || 'relevance');
    setCurrentPage(parseInt(searchParams.get('page') || '1'));
  }, [searchParams]);

  // Fetch search results
  const fetchResults = async () => {
    try {
      setLoading(true);
      
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (filters.categories.length > 0) params.set('category', filters.categories[0]); // For simplicity, use first category
      if (filters.brands.length > 0) params.set('brand', filters.brands[0]); // For simplicity, use first brand
      if (filters.minPrice !== null) params.set('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== null) params.set('maxPrice', filters.maxPrice.toString());
      if (filters.minRating !== null) params.set('minRating', filters.minRating.toString());
      params.set('sortBy', sortBy);
      params.set('page', currentPage.toString());
      params.set('limit', '12');

      const response = await fetch(`/api/search?${params.toString()}`);
      const data = await response.json();
      
      if (data.success) {
        setResults(data.data);
      } else {
        console.error('Search failed:', data.error);
      }
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch results when filters change
  useEffect(() => {
    fetchResults();
  }, [query, filters, sortBy, currentPage]);

  // Update URL when filters change
  const updateURL = (newFilters: ActiveFilters, newSortBy?: string, newPage?: number) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (newFilters.categories.length > 0) params.set('category', newFilters.categories[0]);
    if (newFilters.brands.length > 0) params.set('brand', newFilters.brands[0]);
    if (newFilters.minPrice !== null) params.set('minPrice', newFilters.minPrice.toString());
    if (newFilters.maxPrice !== null) params.set('maxPrice', newFilters.maxPrice.toString());
    if (newFilters.minRating !== null) params.set('minRating', newFilters.minRating.toString());
    if (newSortBy && newSortBy !== 'relevance') params.set('sortBy', newSortBy);
    if (newPage && newPage !== 1) params.set('page', newPage.toString());

    const newURL = `/search${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newURL, { scroll: false });
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters: ActiveFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters, sortBy, 1);
  };

  // Handle sort change
  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
    updateURL(filters, newSortBy, 1);
  };

  // Handle page change
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    updateURL(filters, sortBy, newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle new search
  const handleSearch = (newQuery: string) => {
    const params = new URLSearchParams();
    params.set('q', newQuery);
    router.push(`/search?${params.toString()}`);
  };

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'popularity', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name A-Z' }
  ];

  return (
    <>
      <Breadcrumb 
        title="Search Results" 
        pages={query ? [`Search: "${query}"`] : ["Search"]} 
      />
      
      <section className="py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          
          {/* Search Header */}
          <div className="mb-8">
            <div className="max-w-2xl mx-auto mb-6">
              <SearchInput
                placeholder="Search products..."
                onSearch={handleSearch}
                className="w-full"
              />
            </div>
            
            {results && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-gray-600">
                  {results.pagination.total > 0 ? (
                    <>
                      Showing {((results.pagination.page - 1) * results.pagination.limit) + 1}-
                      {Math.min(results.pagination.page * results.pagination.limit, results.pagination.total)} of{' '}
                      {results.pagination.total} results
                      {query && ` for "${query}"`}
                    </>
                  ) : (
                    <>No results found{query && ` for "${query}"`}</>
                  )}
                </div>
                
                {results.pagination.total > 0 && (
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Sort by:</label>
                    <select
                      value={sortBy}
                      onChange={(e) => handleSortChange(e.target.value)}
                      className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent bg-white"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFiltersChange={handleFiltersChange}
                className="sticky top-4"
              />
            </div>

            {/* Results */}
            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg shadow-sm border p-4 animate-pulse">
                      <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  ))}
                </div>
              ) : results?.products.length ? (
                <>
                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {results.products.map((product) => (
                      <ProductItem key={product._id} item={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {results.pagination.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={!results.pagination.hasPrevPage}
                        className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      
                      {[...Array(Math.min(5, results.pagination.totalPages))].map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`px-4 py-2 text-sm border rounded-lg ${
                              pageNum === currentPage
                                ? 'bg-blue text-white border-blue'
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={!results.pagination.hasNextPage}
                        className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search or filter criteria
                  </p>
                  <button
                    onClick={() => handleFiltersChange({
                      categories: [],
                      brands: [],
                      minPrice: null,
                      maxPrice: null,
                      minRating: null
                    })}
                    className="px-6 py-2 bg-blue text-white rounded-lg hover:bg-blue-dark transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const SearchPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-2 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  );
};

export default SearchPage;