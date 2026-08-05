import React, { useState } from 'react';
import { SlidersHorizontal, Filter, Sparkles, Check, Download, Cpu, Terminal, Headphones, Server, Shield, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types';
import ProductCard from './ProductCard';

interface CatalogSectionProps {
  onQuickView: (product: Product) => void;
  onDirectBuy?: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onQuickView, onDirectBuy }) => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    onlyInStock,
    setOnlyInStock,
    formatPrice
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Filter & Search Logic
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.features && product.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesPrice = product.price <= priceRange;
    const matchesStock = !onlyInStock || product.stock > 0;

    return matchesCategory && matchesSearch && matchesPrice && matchesStock;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const categories: { label: string; value: ProductCategory | 'All'; icon: React.ReactNode }[] = [
    { label: 'Toutes les Offres', value: 'All', icon: <Sparkles className="w-4 h-4" /> },
    { label: 'Logiciels & Apps', value: 'Software', icon: <Download className="w-4 h-4" /> },
    { label: 'Systèmes OS', value: 'Systems', icon: <Server className="w-4 h-4" /> },
    { label: 'Services & Cloud', value: 'Services', icon: <Shield className="w-4 h-4" /> },
    { label: 'Matériel High-Tech', value: 'Hardware', icon: <Cpu className="w-4 h-4" /> },
    { label: 'Outils Développeur', value: 'DevTools', icon: <Terminal className="w-4 h-4" /> },
    { label: 'Accessoires Studio', value: 'Accessories', icon: <Headphones className="w-4 h-4" /> }
  ];

  return (
    <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-slate-900">
      
      {/* Prominent Search Bar */}
      <div className="relative w-full max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          id="catalog-search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher un produit, logiciel, câble, accessoire, licence..."
          className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-300 rounded-2xl text-sm sm:text-base text-slate-900 placeholder-slate-400 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full transition"
            title="Effacer la recherche"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Pills Header */}
      <div className="flex items-center justify-between overflow-x-auto pb-2 gap-2 no-scrollbar">
        <div className="flex space-x-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center space-x-2 transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Sort Control Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        
        {/* Left Filters */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Price Range Slider */}
          <div className="flex items-center space-x-3 text-xs">
            <span className="text-slate-600 font-semibold">Prix Max: <strong className="text-slate-900">{formatPrice(priceRange)}</strong></span>
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-32 accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* In Stock Only Checkbox */}
          <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer select-none font-medium">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-100 border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>En stock uniquement</span>
          </label>

        </div>

        {/* Right Sort Selector */}
        <div className="flex items-center space-x-2 text-xs">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          <span className="text-slate-600 font-semibold">Trier par :</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="featured">En vedette / Recommandé</option>
            <option value="price-asc">Prix : croissant</option>
            <option value="price-desc">Prix : décroissant</option>
            <option value="rating">Meilleurs avis client</option>
          </select>
        </div>

      </div>

      {/* Catalog Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            {selectedCategory === 'All' ? 'Tous nos Produits' : selectedCategory}
          </h2>
          <span className="text-xs text-slate-500 font-medium">{sortedProducts.length} référence(s) affichée(s)</span>
        </div>

        {sortedProducts.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl p-8 space-y-3 shadow-sm">
            <Filter className="w-12 h-12 mx-auto text-slate-400 opacity-40" />
            <h3 className="text-base font-bold text-slate-800">Aucun produit ne correspond à vos filtres.</h3>
            <p className="text-xs text-slate-500">Essayez de réinitialiser la recherche ou d'augmenter la plage de prix.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} onDirectBuy={onDirectBuy} />
            ))}
          </div>
        )}
      </div>

    </section>
  );
};

export default CatalogSection;
