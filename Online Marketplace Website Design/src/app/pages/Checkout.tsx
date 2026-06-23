import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CreditCard, Wallet, Banknote, Truck, CheckCircle, ArrowLeft } from "lucide-react";
import { MOCK_PRODUCTS } from "../data/products";

export function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("gcash");
  const [isSuccess, setIsSuccess] = useState(false);

  // Use a subset of mock products for cart
  const cartItems = [
    { ...MOCK_PRODUCTS[0], quantity: 2 },
    { ...MOCK_PRODUCTS[4], quantity: 1 }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = 85;
  const total = subtotal + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      navigate("/dashboard/customer");
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 text-green-600 rounded-full mb-6">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-lg text-neutral-600 mb-8">
          Thank you for supporting our local farmers. Your fresh produce is on the way.
        </p>
        <p className="text-neutral-500 animate-pulse">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-green-800 hover:text-green-600 mb-6 font-medium">
        <ArrowLeft size={20} />
        Continue Shopping
      </Link>

      <h1 className="text-3xl font-bold text-neutral-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Details */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Truck className="text-green-700" /> Shipping Details
            </h2>
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">First Name</label>
                  <input required type="text" className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" defaultValue="Juan" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Last Name</label>
                  <input required type="text" className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" defaultValue="Dela Cruz" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
                <input required type="tel" className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" defaultValue="+63 912 345 6789" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Delivery Address</label>
                <textarea required className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none h-24" defaultValue="123 Mabini St., Brgy. San Lorenzo, Makati City, Metro Manila"></textarea>
              </div>
            </form>
          </section>

          {/* Payment Method */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard className="text-green-700" /> Payment Method
            </h2>
            <div className="space-y-3">
              <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'gcash' ? 'border-blue-500 bg-blue-50/30' : 'border-neutral-200 hover:border-blue-300'}`}>
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="gcash" checked={paymentMethod === 'gcash'} onChange={() => setPaymentMethod('gcash')} className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                  <span className="font-semibold text-neutral-800">GCash</span>
                </div>
                <Wallet className="text-blue-500" />
              </label>

              <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'maya' ? 'border-green-500 bg-green-50/30' : 'border-neutral-200 hover:border-green-300'}`}>
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="maya" checked={paymentMethod === 'maya'} onChange={() => setPaymentMethod('maya')} className="w-5 h-5 text-green-600 focus:ring-green-500" />
                  <span className="font-semibold text-neutral-800">Maya</span>
                </div>
                <Wallet className="text-green-500" />
              </label>

              <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-amber-500 bg-amber-50/30' : 'border-neutral-200 hover:border-amber-300'}`}>
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-5 h-5 text-amber-600 focus:ring-amber-500" />
                  <span className="font-semibold text-neutral-800">Cash on Delivery</span>
                </div>
                <Banknote className="text-amber-600" />
              </label>
            </div>
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold line-clamp-2">{item.name}</h4>
                    <div className="text-sm text-neutral-500">{item.quantity} x ₱{item.price}</div>
                  </div>
                  <div className="font-semibold text-sm">₱{item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-neutral-200 pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>₱{subtotal}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping Fee</span>
                <span>₱{shippingFee}</span>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 mb-6">
              <div className="flex justify-between font-bold text-xl text-green-900">
                <span>Total</span>
                <span>₱{total}</span>
              </div>
            </div>

            <button 
              type="submit" 
              form="checkout-form"
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold text-lg py-4 rounded-xl transition-colors shadow-sm"
            >
              Place Order Now
            </button>
            <p className="text-xs text-center text-neutral-500 mt-4 flex justify-center items-center gap-1">
              <CheckCircle size={12} />
              100% Satisfaction Guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
