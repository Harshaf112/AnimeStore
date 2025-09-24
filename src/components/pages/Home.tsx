import React, { useState } from 'react';
import { Star, TrendingUp, Award } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import { products } from '../../data/products';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'sketch' | 'clothing'>('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black via-red-900 to-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-red-500">AnimeStore</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Premium anime merchandise for true Anime Fans
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2 bg-red-600 px-4 py-2 rounded-full">
              <Award size={16} />
              <span>Authentic Products</span>
            </div>
            <div className="flex items-center space-x-2 bg-red-600 px-4 py-2 rounded-full">
              <TrendingUp size={16} />
              <span>Trending Designs</span>
            </div>
            <div className="flex items-center space-x-2 bg-red-600 px-4 py-2 rounded-full">
              <Star size={16} />
              <span>Premium Quality</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of the most popular anime merchandise
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            
            <div className="flex justify-center space-x-4 mb-8">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Products
              </button>
              <button
                onClick={() => setSelectedCategory('sketch')}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === 'sketch'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Sketches
              </button>
              <button
                onClick={() => setSelectedCategory('clothing')}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === 'clothing'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Clothing
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">7.8K+</div>
              <div className="text-red-200">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">599+</div>
              <div className="text-red-200">Unique Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-red-200">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;