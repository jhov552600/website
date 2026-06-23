import { Link } from "react-router";
import { Sprout, Users, MapPin, Heart } from "lucide-react";

export function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-6">About FarmDirect PH</h1>
        <p className="text-xl text-neutral-600 leading-relaxed">
          We are on a mission to connect Filipino farmers directly to consumers, eliminating the middlemen to ensure fairer prices for farmers and fresher produce for every household.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div className="bg-white p-8 rounded-2xl text-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sprout size={32} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Fresh Daily</h3>
          <p className="text-neutral-600">Harvested and delivered straight from our partner farms to ensure maximum freshness.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl text-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users size={32} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Empowering Farmers</h3>
          <p className="text-neutral-600">By removing middlemen, farmers earn up to 40% more for their hard work and produce.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl text-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin size={32} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Local Sourcing</h3>
          <p className="text-neutral-600">We partner exclusively with local farms across the Philippines to reduce carbon footprint.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl text-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart size={32} />
          </div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Community First</h3>
          <p className="text-neutral-600">Supporting a sustainable agricultural ecosystem that benefits everyone in the community.</p>
        </div>
      </div>

      <div className="bg-green-800 text-white rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Join our growing community</h2>
          <p className="text-green-100 text-lg mb-0">
            Whether you are a consumer looking for fresh palengke goods or a farmer wanting to sell your produce, FarmDirect PH is here for you.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link to="/" className="bg-yellow-400 text-green-900 font-bold px-8 py-4 rounded-xl hover:bg-yellow-300 transition-colors text-center">
            Start Shopping
          </Link>
          <Link to="/dashboard/farmer" className="bg-transparent border-2 border-green-400 text-white font-bold px-8 py-4 rounded-xl hover:bg-green-700 transition-colors text-center">
            Sell Produce
          </Link>
        </div>
      </div>
    </div>
  );
}
