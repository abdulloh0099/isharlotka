import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { Loader } from '../../components/Loader/Loader';
import './Catalog.css';
import { categoryText, tr } from '../../i18n';
import { FiSearch, FiX } from 'react-icons/fi';

export const Catalog = () => {
  const { products, loading, searchQuery, setSearchQuery, language, selectedModel } = useShop();
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [maxPrice, setMaxPrice] = useState(20000);

  React.useEffect(() => {
    if (initialSearch) {
      setSearchQuery(initialSearch);
    }
  }, [initialSearch]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = product.price <= maxPrice;

      const matchModel = product.compatibleModels?.includes(selectedModel);
      return matchCategory && matchSearch && matchPrice && matchModel;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.isPopular ? 1 : -1;
    });
  }, [products, selectedCategory, searchQuery, maxPrice, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('popular');
    setMaxPrice(20000);
  };

  return (
    <div className="page-wrapper catalog-page">
      <div className="container">
        <h1 className="catalog-header-title">{tr(language,'catalog')}</h1>

        {/* Filter Controls Bar */}
        <div className="catalog-controls">
          {/* Category Tabs */}
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`category-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {categoryText(cat.id,language)}
              </button>
            ))}
          </div>

          {/* Sort & Price Controls */}
          <div className="catalog-filters-row">
            {/* Sort Select */}
            <div className="filter-select-wrapper">
              <label htmlFor="sortBy">{tr(language,'sort')}</label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="popular">{tr(language,'popular')}</option>
                <option value="price-asc">{tr(language,'cheap')}</option>
                <option value="price-desc">{tr(language,'expensive')}</option>
                <option value="rating">{tr(language,'rating')}</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="price-filter-box">
              <label htmlFor="maxPrice">{tr(language,'priceTo')} <strong>{maxPrice.toLocaleString('ru-RU')} ₽</strong></label>
              <input
                type="range"
                id="maxPrice"
                min="500"
                max="20000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-range-slider"
              />
            </div>
          </div>
        </div>

        {/* Results Info & Reset */}
        <div className="catalog-results-header">
          <span className="results-count">{tr(language,'found')} {filteredProducts.length}</span>
          {(selectedCategory !== 'all' || searchQuery || maxPrice < 20000) && (
            <button className="reset-filters-btn" onClick={resetFilters}>
              {tr(language,'reset')} <FiX/>
            </button>
          )}
        </div>

        {/* Loading Spinner or Grid */}
        {loading ? (
          <Loader text={tr(language,'loading')} />
        ) : filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <div className="empty-icon"><FiSearch/></div>
            <h3 className="empty-title">{tr(language,'notFound')}</h3>
            <p className="empty-desc">
              {tr(language,'notFound')}
            </p>
            <button className="reset-filters-btn-large" onClick={resetFilters}>
              {tr(language,'showAll')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
