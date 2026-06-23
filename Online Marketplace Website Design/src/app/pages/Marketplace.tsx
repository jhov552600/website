import { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, MapPin, Star, ShoppingCart } from "lucide-react";
import { MOCK_PRODUCTS } from "../data/products";

const CATEGORIES = ["All", "Vegetables", "Fruits", "Grains", "Meat"];

export function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-900 mb-2">Online Palengke</h1>
        <p className="text-neutral-600">Fresh farm produce delivered straight to your door.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters - Sidebar on Desktop */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 sticky top-24">
            <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
              <Filter size={20} className="text-green-700" />
              Categories
            </h2>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-left whitespace-nowrap transition-colors ${
                    activeCategory === cat 
                      ? "bg-green-700 text-white font-medium" 
                      : "bg-neutral-100 hover:bg-green-100 text-neutral-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <hr className="my-6 hidden lg:block border-neutral-200" />
            
            <div className="hidden lg:block">
              <h2 className="font-semibold text-lg mb-4">Location</h2>
              <select className="w-full p-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                <option>Anywhere in PH</option>
                <option>Metro Manila</option>
                <option>Luzon</option>
                <option>Visayas</option>
                <option>Mindanao</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search Bar */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Search for tomatoes, rice, pork..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 shadow-sm"
            />
            <Search className="absolute left-4 top-3.5 text-neutral-400" size={20} />
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <Link 
                key={product.id} 
                to={`/product/${product.id}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-neutral-200 overflow-hidden flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-green-800">
                    {product.category}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-neutral-500 mb-2">
                    <MapPin size={14} />
                    <span>{product.farm} • {product.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm font-medium text-amber-600 mb-4">
                    <Star size={14} className="fill-amber-500" />
                    {product.rating}
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-green-700">₱{product.price}</span>
                      <span className="text-sm text-neutral-500">/{product.unit}</span>
                    </div>
                    <button className="p-2 bg-green-100 text-green-700 rounded-full hover:bg-green-600 hover:text-white transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Added to cart!");
                      }}
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-500 text-lg">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
