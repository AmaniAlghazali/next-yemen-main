"use client";

import { useState, useMemo, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "./_FilterSidebar";
import ListProductCard from "./_ListProductCard";
import {
  AiOutlineSearch,
  AiOutlineClose,
  AiOutlineDown,
  AiOutlineFilter,
  AiOutlineAppstore,
  AiOutlineUnorderedList,
} from "react-icons/ai";

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "name", label: "Name: A-Z" },
];

function mapApiProduct(item) {
  const slug = item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return {
    id: item.id,
    name: item.title,
    slug,
    price: item.price,
    description: item.description,
    category: item.category
      .replace(/'/g, "")
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    images: [item.image],
    rating: item.rating.rate,
    reviews: item.rating.count,
    originalPrice: null,
    badge: null,
    colors: null,
    sizes: null,
    inStock: true,
  };
}
const ITEMS_PER_PAGE = 8;
const chipClass = "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-400/10 text-emerald-400 rounded-full";
const activeViewClass = "bg-emerald-400 text-gray-950";

function HeroBanner() {
  return (
    <section className="relative bg-gray-950 border-b border-white/10">
      <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">Estore Collection</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">All Products</h1>
        <p className="mt-3 text-sm md:text-base text-gray-400 max-w-lg">
          Explore our curated collection of premium products. Find everything you need in one place.
        </p>
      </div>
    </section>
  );
}

function FilterToggle({ count, onOpen }) {
  return (
    <div className="flex lg:hidden items-center justify-between mb-6">
      <button onClick={onOpen} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-200">
        <AiOutlineFilter size={16} />
        Filters
      </button>
      <p className="text-sm text-gray-400">{count} product{count !== 1 && "s"}</p>
    </div>
  );
}

function MobileFilterOverlay({ open, onClose, filterProps }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute top-0 left-0 h-full w-80 max-w-[85vw] bg-gray-950 border-r border-white/10 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white">Filters</h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
            <AiOutlineClose size={18} />
          </button>
        </div>
        <FilterSidebar {...filterProps} />
      </aside>
    </div>
  );
}

function ProductsToolbar({ paginatedCount, filteredCount, viewMode, onViewModeChange, sortBy, onSortChange }) {
  return (
    <div className="hidden lg:flex items-center justify-between mb-6">
      <p className="text-sm text-gray-400">
        Showing <span className="text-white font-medium">{paginatedCount}</span> of{" "}
        <span className="text-white font-medium">{filteredCount}</span> products
      </p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
          <button onClick={() => onViewModeChange("grid")} className={`p-1.5 rounded-lg transition-all duration-200 ${viewMode === "grid" ? activeViewClass : "text-gray-400 hover:text-white"}`} aria-label="Grid view">
            <AiOutlineAppstore size={16} />
          </button>
          <button onClick={() => onViewModeChange("list")} className={`p-1.5 rounded-lg transition-all duration-200 ${viewMode === "list" ? activeViewClass : "text-gray-400 hover:text-white"}`} aria-label="List view">
            <AiOutlineUnorderedList size={16} />
          </button>
        </div>
        <div className="relative">
          <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort products" className="appearance-none pl-3 pr-8 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors cursor-pointer">
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-gray-950">{opt.label}</option>
            ))}
          </select>
          <AiOutlineDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function MobileSortBar({ count, sortBy, onSortChange }) {
  return (
    <div className="flex lg:hidden items-center justify-between mb-4">
      <div className="relative">
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort products" className="appearance-none pl-3 pr-8 py-2 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors cursor-pointer">
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-gray-950">{opt.label}</option>
          ))}
        </select>
        <AiOutlineDown size={11} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>
      <p className="text-sm text-gray-400">{count} product{count !== 1 && "s"}</p>
    </div>
  );
}

function ActiveFilterChips({ activeCategory, onClearCategory, searchQuery, onClearSearch, priceRange, maxPrice, onClearPrice, onReset }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {activeCategory !== "All" && (
        <span className={chipClass}>
          {activeCategory}
          <button onClick={onClearCategory}><AiOutlineClose size={12} /></button>
        </span>
      )}
      {searchQuery && (
        <span className={chipClass}>
          &ldquo;{searchQuery}&rdquo;
          <button onClick={onClearSearch}><AiOutlineClose size={12} /></button>
        </span>
      )}
      {priceRange[1] < maxPrice && (
        <span className={chipClass}>
          Under ${priceRange[1]}
          <button onClick={onClearPrice}><AiOutlineClose size={12} /></button>
        </span>
      )}
      <button onClick={onReset} className="text-xs text-gray-500 hover:text-white transition-colors">Clear all</button>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
        <AiOutlineSearch size={24} className="text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-1">No products found</h3>
      <p className="text-sm text-gray-400 mb-6 max-w-xs">Try adjusting your search or filter criteria.</p>
      <button onClick={onReset} className="px-5 py-2.5 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200">
        Clear all filters
      </button>
    </div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const btnClass = "px-3 py-2 text-sm font-medium text-gray-400 bg-white/5 border border-white/10 rounded-xl hover:text-white hover:bg-white/10 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed";
  const pageBtnClass = (active) => `w-9 h-9 text-sm font-medium rounded-xl transition-all duration-200 ${active ? activeViewClass : "text-gray-400 bg-white/5 border border-white/10 hover:text-white hover:bg-white/10"}`;
  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className={btnClass}>Previous</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button key={page} onClick={() => onPageChange(page)} className={pageBtnClass(page === currentPage)}>{page}</button>
      ))}
      <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className={btnClass}>Next</button>
    </div>
  );
}

function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductListView({ products }) {
  return (
    <div className="flex flex-col gap-4">
      {products.map((product) => (
        <ListProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function useProducts() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const mapped = data.map(mapApiProduct);
        setAllProducts(mapped);
      } catch (err) {
        setError(err.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const cats = [...new Set(allProducts.map((p) => p.category))];
    return ["All", ...cats.sort()];
  }, [allProducts]);

  const maxPrice = allProducts.length > 0
    ? Math.max(...allProducts.map((p) => p.price))
    : 1000;

  useEffect(() => {
    if (allProducts.length > 0) {
      setPriceRange([0, maxPrice]);
    }
  }, [maxPrice, allProducts.length]);

  const filtered = useMemo(() => {
    let result = [...allProducts];
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      );
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [allProducts, activeCategory, searchQuery, priceRange, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const hasActiveFilters = activeCategory !== "All" || sortBy !== "default" || searchQuery || priceRange[0] > 0 || priceRange[1] < maxPrice;

  const resetFilters = () => { setActiveCategory("All"); setSortBy("default"); setSearchQuery(""); setPriceRange([0, maxPrice]); setCurrentPage(1); };
  const search = (value) => { setSearchQuery(value); setCurrentPage(1); };
  const filterByCategory = (cat) => { setActiveCategory(cat); setCurrentPage(1); };
  const filterByPrice = (range) => { setPriceRange(range); setCurrentPage(1); };
  const sort = (value) => { setSortBy(value); setCurrentPage(1); };

  const filterProps = {
    searchQuery, onSearchChange: search, activeCategory, onCategoryChange: filterByCategory,
    priceRange, onPriceRangeChange: filterByPrice, maxPrice, hasActiveFilters, onReset: resetFilters,
    categories,
  };

  return {
    loading, error, allProducts,
    filtered: filtered.length, paginated, totalPages, currentPage, setCurrentPage,
    viewMode, setViewMode, sortBy, sort, searchQuery, activeCategory, priceRange, maxPrice,
    hasActiveFilters, resetFilters, filterProps, showMobileFilters, setShowMobileFilters,
    categories,
    clearCategory: () => { setActiveCategory("All"); setCurrentPage(1); },
    clearSearch: () => { setSearchQuery(""); setCurrentPage(1); },
    clearPrice: () => { setPriceRange([0, maxPrice]); setCurrentPage(1); },
  };
}

function LoadingSkeleton() {
  return (
    <section className="bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="animate-pulse space-y-6">
              <div className="h-10 bg-white/5 rounded-xl" />
              <div className="space-y-2">
                {[1, 2, 3, 4].map((i) => <div key={i} className="h-8 bg-white/5 rounded-lg" />)}
              </div>
              <div className="h-16 bg-white/5 rounded-xl" />
            </div>
          </aside>
          <div className="flex-1">
            <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="aspect-square bg-white/5" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-20 bg-white/5 rounded" />
                    <div className="h-4 w-3/4 bg-white/5 rounded" />
                    <div className="h-3 w-1/2 bg-white/5 rounded" />
                    <div className="h-6 w-16 bg-white/5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <section className="bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-400/10 border border-red-400/20 flex items-center justify-center mb-4">
            <AiOutlineClose size={24} className="text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Failed to load products</h3>
          <p className="text-sm text-gray-400 mb-6 max-w-xs">{message}</p>
          <button onClick={onRetry} className="px-5 py-2.5 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200">
            Try again
          </button>
        </div>
      </div>
    </section>
  );
}

/** Products listing page with filtering, sorting, pagination, and grid/list views. */
export default function ProductsPage() {
  const p = useProducts();

  if (p.loading) {
    return (
      <>
        <HeroBanner />
        <LoadingSkeleton />
      </>
    );
  }

  if (p.error) {
    return (
      <>
        <HeroBanner />
        <ErrorState message={p.error} onRetry={() => window.location.reload()} />
      </>
    );
  }

  return (
    <>
      <HeroBanner />
      <section className="bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <FilterToggle count={p.filtered} onOpen={() => p.setShowMobileFilters(true)} />
          <MobileFilterOverlay open={p.showMobileFilters} onClose={() => p.setShowMobileFilters(false)} filterProps={p.filterProps} />
          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24">
                <FilterSidebar {...p.filterProps} />
              </div>
            </aside>
            <div className="flex-1 min-w-0">
              <ProductsToolbar paginatedCount={p.paginated.length} filteredCount={p.filtered} viewMode={p.viewMode} onViewModeChange={p.setViewMode} sortBy={p.sortBy} onSortChange={p.sort} />
              <MobileSortBar count={p.filtered} sortBy={p.sortBy} onSortChange={p.sort} />
              {p.hasActiveFilters && (
                <ActiveFilterChips activeCategory={p.activeCategory} onClearCategory={p.clearCategory} searchQuery={p.searchQuery} onClearSearch={p.clearSearch} priceRange={p.priceRange} maxPrice={p.maxPrice} onClearPrice={p.clearPrice} onReset={p.resetFilters} />
              )}
              {p.paginated.length === 0 && !p.loading && <EmptyState onReset={p.resetFilters} />}
              {p.viewMode === "grid" && p.paginated.length > 0 && <ProductGrid products={p.paginated} />}
              {p.viewMode === "list" && p.paginated.length > 0 && <ProductListView products={p.paginated} />}
              <Pagination currentPage={p.currentPage} totalPages={p.totalPages} onPageChange={p.setCurrentPage} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
