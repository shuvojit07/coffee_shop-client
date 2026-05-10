import { useState } from "react";
import { Coffee, Menu, X, LayoutDashboard } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Orders", path: "/orders" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#1a0f0a]/95 backdrop-blur-md text-white sticky top-0 z-50 shadow-xl border-b border-[#3d2b1f]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group transition-transform active:scale-95">
            <div className="bg-[#d97706] p-2.5 rounded-2xl shadow-[0_0_20px_rgba(217,119,6,0.2)] group-hover:rotate-12 transition-all duration-300">
              <Coffee size={26} className="text-[#1a0f0a]" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black tracking-tighter leading-none italic">
                COFFEE<span className="text-[#d97706] not-italic">ZONE</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#a8907e] font-bold mt-1">
                Premium Roasters
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 group ${
                  isActive(link.path)
                    ? "text-[#d97706] bg-[#d97706]/10"
                    : "text-[#c2b0a3] hover:text-white"
                }`}
              >
                {link.name}
                {/* Hover Underline Effect */}
                {!isActive(link.path) && (
                  <span className="absolute bottom-2 left-1/2 w-0 h-0.5 bg-[#d97706] transition-all duration-300 group-hover:w-1/3 group-hover:left-[33%]"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Action Buttons (Admin/Seller Quick Action) */}
          <div className="flex items-center gap-4">
            <Link 
              to="/dashboard" 
              className="hidden sm:flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-[#1a0f0a] px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg active:scale-95"
            >
              <LayoutDashboard size={18} />
              Admin Portal
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#d97706] hover:bg-[#d97706]/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar (Smooth Slide Down) */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? "max-h-80 opacity-100 border-t border-[#3d2b1f]" : "max-h-0 opacity-0"
      }`}>
        <div className="px-6 py-6 space-y-3 bg-[#1a0f0a] shadow-inner">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between p-4 rounded-xl text-lg font-bold transition-all ${
                isActive(link.path) 
                  ? "bg-[#d97706] text-[#1a0f0a]" 
                  : "bg-white/5 text-[#c2b0a3] hover:bg-white/10"
              }`}
            >
              {link.name}
              <div className={`w-2 h-2 rounded-full ${isActive(link.path) ? "bg-[#1a0f0a]" : "bg-[#d97706]"}`}></div>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;