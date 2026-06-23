import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Star, MapPin, ShieldCheck, Truck, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { MOCK_PRODUCTS } from "../data/products";

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = MOCK_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-green-700 hover:underline">Return to Marketplace</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    alert(`Added ${quantity} ${product.unit} of ${product.name} to cart.`);
    navigate("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-green-800 hover:text-green-600 mb-6 font-medium">
        <ArrowLeft size={20} />
        Back to Palengke
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8">
          {/* Product Image */}
          <div className="h-64 md:h-full min-h-[300px] md:min-h-[500px]">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="p-6 md:p-8 flex flex-col">
            <div className="mb-2 text-sm font-bold text-green-700 uppercase tracking-wider">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded font-medium text-sm">
                <Star size={16} className="fill-amber-500" />
                {product.rating}
              </div>
              <span className="text-neutral-500 text-sm">{product.reviews} reviews</span>
              <span className="text-neutral-300">•</span>
              <span className="text-green-700 text-sm font-medium flex items-center gap-1">
                <ShieldCheck size={16} /> Verified Seller
              </span>
            </div>

            <div className="text-4xl font-bold text-green-800 mb-2">
              ₱{product.price} <span className="text-lg text-neutral-500 font-normal">/ {product.unit}</span>
            </div>
            
            <p className="text-neutral-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Farm Info */}
            <div className="bg-neutral-50 rounded-xl p-4 mb-8 border border-neutral-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <div className="font-semibold text-neutral-900">{product.farm}</div>
                <div className="text-sm text-neutral-500 flex items-center gap-1">
                  Location: {product.location}
                </div>
              </div>
            </div>

            <div className="mt-auto border-t border-neutral-200 pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border border-neutral-300 rounded-xl bg-white w-full sm:w-32 h-14">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-full flex items-center justify-center text-neutral-500 hover:text-green-700 hover:bg-green-50 rounded-l-xl transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <div className="flex-1 text-center font-semibold text-lg">{quantity}</div>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-full flex items-center justify-center text-neutral-500 hover:text-green-700 hover:bg-green-50 rounded-r-xl transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white text-lg font-semibold rounded-xl h-14 flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  Buy Now
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-neutral-500">
                <Truck size={16} />
                Same-day delivery available for orders before 2 PM.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
