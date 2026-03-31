"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/store/ProductCard";
import { PRODUCTS, CATEGORIES, PRODUCT_TYPES } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const defaultCategory = searchParams.get("category");

  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    defaultCategory ? [defaultCategory] : []
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(300);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Search
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || 
                           product.description.toLowerCase().includes(search.toLowerCase());
      
      // Category
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      
      // Type
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(product.type);
      
      // Price
      const matchesPrice = product.price <= priceRange;

      return matchesSearch && matchesCategory && matchesType && matchesPrice;
    });
  }, [search, selectedCategories, selectedTypes, priceRange]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedTypes([]);
    setPriceRange(300);
    setSearch("");
  };

  const FiltersContent = () => (
    <div className="space-y-8">
      <div>
        <h4 className="font-semibold mb-4">Categories</h4>
        <div className="space-y-2">
          {CATEGORIES.map(category => (
            <label key={category} className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="rounded border-neutral-300 text-black focus:ring-black"
              />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Product Type</h4>
        <div className="space-y-2">
          {PRODUCT_TYPES.map(type => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={selectedTypes.includes(type)}
                onChange={() => toggleType(type)}
                className="rounded border-neutral-300 text-black focus:ring-black"
              />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Max Price: ${priceRange}</h4>
        <input 
          type="range" 
          min="0" 
          max="300" 
          step="5"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-black"
        />
        <div className="flex justify-between text-xs text-neutral-500 mt-2">
          <span>$0</span>
          <span>$300</span>
        </div>
      </div>

      <Button onClick={clearFilters} variant="outline" className="w-full">
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 md:px-8 py-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tighter">THE COLLECTION</h1>
          <p className="text-neutral-500 text-sm mt-1">Showing {filteredProducts.length} results</p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <Input 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
            {search && (
              <button 
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="h-4 w-4 text-neutral-500 hover:text-black" />
              </button>
            )}
          </div>
          
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden shrink-0")}>
              <SlidersHorizontal className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="mb-6">
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <FiltersContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex gap-8 items-start">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 shrink-0 px-4 py-6 bg-neutral-50 rounded-xl sticky top-24">
          <FiltersContent />
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-neutral-50 rounded-2xl">
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-neutral-500 mb-6">Try adjusting your filters or search query.</p>
              <Button onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
