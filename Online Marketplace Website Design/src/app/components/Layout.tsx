import { Link, Outlet, useLocation } from "react-router";
import { ShoppingCart, Menu, Store, User, Sprout, X } from "lucide-react";
import { useState } from "react";

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Palengke", path: "/" },
    { label: "My Orders", path: "/dashboard/customer" },
    { label: "Farmer Portal", path: "/dashboard/farmer" },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans text-neutral-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-green-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden p-1 hover:bg-green-600 rounded"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <Sprout className="text-yellow-400" size={28} />
              <span className="text-xl font-bold tracking-tight">FarmDirect<span className="text-yellow-400">PH</span></span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-yellow-300 transition-colors ${
                  location.pathname === link.path ? "text-yellow-400" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/checkout" className="relative p-2 hover:bg-green-600 rounded-full transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute top-0 right-0 bg-yellow-500 text-green-900 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-green-700">
                3
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-2 bg-green-800 px-3 py-1.5 rounded-full text-sm">
              <User size={16} />
              <span>Juan D.</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-4 bg-green-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sprout className="text-yellow-400" size={24} />
                <span className="font-bold text-lg">FarmDirect<span className="text-yellow-400">PH</span></span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4 flex flex-col gap-4 flex-1 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium p-2 rounded-lg ${
                    location.pathname === link.path ? "bg-green-50 text-green-700" : "text-neutral-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="p-4 border-t border-neutral-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  <User size={20} />
                </div>
                <div>
                  <div className="font-medium">Juan Dela Cruz</div>
                  <div className="text-xs text-neutral-500">Customer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full mx-auto pb-16 md:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-8 text-sm mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sprout className="text-green-500" size={24} />
              <span className="text-xl font-bold text-white">FarmDirect<span className="text-green-500">PH</span></span>
            </div>
            <p className="mb-4">Connecting Filipino farmers directly to your dining table. Fresh, affordable, and local.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-green-400">Palengke</Link></li>
              <li><Link to="/dashboard/farmer" className="hover:text-green-400">Sell Produce</Link></li>
              <li><Link to="/about" className="hover:text-green-400">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>support@farmdirect.ph</li>
              <li>+63 912 345 6789</li>
              <li>Manila, Philippines</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-neutral-800 text-center text-neutral-500">
          © 2026 FarmDirect PH. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
