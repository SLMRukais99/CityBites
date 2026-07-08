import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import Hero from '../components/Hero';
import SideImageContent from '../components/SideImageContent';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const fetchProducts = useCallback(async (categoryId = null) => {
    setLoadingProducts(true);
    try {
      const q = categoryId ? `?categoryId=${categoryId}` : '';
      const res = await api.get('/products' + q);
      setProducts(res.data || []);
    } catch (err) {
      console.error('Failed to load products:', err);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await api.get('/categories');
        if (mounted) setCategories(res.data || []);
      } catch (err) {
        console.error('Failed to load categories:', err);
        if (mounted) setCategories([]);
      }

      if (mounted) fetchProducts();
    })();

    return () => {
      mounted = false;
    };
  }, [fetchProducts]);

  function onCategoryClick(catId) {
    const newId = activeCategoryId === catId ? null : catId;
    setActiveCategoryId(newId);
    fetchProducts(newId);
  }

  return (
    <div>
      <Hero />
      <SideImageContent />

      {/* Categories Section */}
      <section className="bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white">Shop by Category</h2>
            <p className="text-white mt-2">Discover our curated collections</p>
          </div>

          {/* Mobile - Horizontal Scroll */}
          <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            {categories.map(c => (
              <div key={c.id} className="min-w-[280px]">
                <CategoryCard 
                  category={c} 
                  active={activeCategoryId === c.id} 
                  onClick={() => onCategoryClick(c.id)} 
                />
              </div>
            ))}
          </div>

          {/* Desktop - Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map(c => (
              <CategoryCard 
                key={c.id} 
                category={c} 
                active={activeCategoryId === c.id} 
                onClick={() => onCategoryClick(c.id)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-gray-50 py-20 px-6 mb-0">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900">
                {activeCategoryId ? 'Filtered Collection' : 'All Products'}
              </h2>
              <p className="text-gray-600 mt-2">
                {activeCategoryId 
                  ? 'Showing items from selected category' 
                  : 'Browse our complete range'}
              </p>
            </div>
            {loadingProducts && (
              <div className="flex items-center gap-2 text-gray-500">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
                <span className="text-sm">Loading...</span>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length ? (
              products.map(p => <ProductCard key={p.id} product={p} />)
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-400 text-lg">No products available</p>
                {activeCategoryId && (
                  <button
                    onClick={() => onCategoryClick(null)}
                    className="mt-4 text-black underline hover:no-underline"
                  >
                    Clear filter
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}