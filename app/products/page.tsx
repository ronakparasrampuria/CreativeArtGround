"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "new") list.sort((a) => (a.isNew ? -1 : 1));
    return list;
  }, [search, selectedCategory, sortBy]);

  return (
    <>
      {/* Hero */}
      <section
        className="pt-28 pb-14 px-4 sm:px-6 text-center"
        style={{
          background: "linear-gradient(135deg, var(--color-off-white) 0%, var(--color-light) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <span className="section-subtitle">The Collection</span>
          <h1 className="section-title mb-4">Shop Handcrafted Art</h1>
          <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
            Every piece is made by hand, with love. Browse {products.length} unique creations
            across {categories.length - 1} categories.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 max-w-7xl mx-auto">
        {/* Search + Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--color-mid-gray)" }}
            />
            <input
              type="text"
              placeholder="Search for tote bags, stone art, Spotify plaques..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X size={15} style={{ color: "var(--color-mid-gray)" }} />
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field sm:w-48"
          >
            <option value="default">Sort: Featured</option>
            <option value="new">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="sm:hidden flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all"
            style={{
              backgroundColor: showFilters ? "var(--color-pink)" : "white",
              color: showFilters ? "white" : "var(--color-dark)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Category Sidebar */}
          <aside className={`${showFilters ? "block" : "hidden"} sm:block w-48 flex-shrink-0`}>
            <h3
              className="font-medium text-sm mb-3 uppercase tracking-wider"
              style={{ color: "var(--color-body)" }}
            >
              Category
            </h3>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="text-left px-3 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{
                    backgroundColor:
                      selectedCategory === cat
                        ? "var(--color-pink-soft)"
                        : "transparent",
                    color:
                      selectedCategory === cat
                        ? "var(--color-pink)"
                        : "var(--color-body)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm" style={{ color: "var(--color-body)" }}>
                Showing <span className="font-semibold" style={{ color: "var(--color-dark)" }}>{filtered.length}</span> products
              </p>
              {/* Category pills (desktop) */}
              <div className="hidden md:flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="px-3 py-1 rounded-full text-xs font-medium transition-all"
                    style={{
                      backgroundColor:
                        selectedCategory === cat
                          ? "var(--color-pink)"
                          : "var(--color-light)",
                      color:
                        selectedCategory === cat
                          ? "white"
                          : "var(--color-body)",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🎨</div>
                <h3
                  className="font-serif text-xl font-semibold mb-2"
                  style={{ color: "var(--color-dark)" }}
                >
                  No products found
                </h3>
                <p className="text-sm mb-6" style={{ color: "var(--color-body)" }}>
                  Try a different search or browse all categories
                </p>
                <button
                  onClick={() => { setSearch(""); setSelectedCategory("All"); }}
                  className="btn-outline"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
