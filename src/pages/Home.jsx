import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Coffee, ArrowRight, ShoppingBag, Star, 
  Clock, ShieldCheck, Play, Award 
} from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Home() {
  const [products, setProducts] = useState([]);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] overflow-x-hidden">
      <Navbar />

      {/* --- PREMIUM ANIMATED HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        {/* Background Image with Parallax & Overlay */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#FAF8F5] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070" 
            alt="Coffee Background"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-[0.2em] text-[#d97706] uppercase bg-[#d97706]/10 border border-[#d97706]/20 rounded-full">
              Established 2026 • Premium Quality
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-tight">
              Elevate Your <span className="text-[#d97706]">Coffee</span> <br /> 
              Ritual Today.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Experience the art of brewing with Dhaka's finest beans. From farm to cup, we ensure every sip is a masterpiece.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/products"
                className="group bg-[#d97706] hover:bg-white text-white hover:text-[#1A0F0A] px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-2xl flex items-center justify-center gap-3"
              >
                Order Now <ShoppingBag size={22} className="group-hover:scale-110 transition" />
              </Link>
              <button className="flex items-center justify-center gap-3 text-white font-bold text-lg hover:text-[#d97706] transition-colors">
                <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-md">
                  <Play size={20} fill="currentColor" />
                </div>
                Watch Our Story
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-[#d97706] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* --- STATS / FEATURES SECTION --- */}
      <section className="relative z-30 -mt-16 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-[3rem] overflow-hidden shadow-2xl">
          {[
            { icon: Award, title: "Award Winning", desc: "Best Coffee Shop 2026" },
            { icon: Coffee, title: "Organic Beans", desc: "100% Direct Trade" },
            { icon: Clock, title: "Express Service", desc: "Freshness Guaranteed" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 flex flex-col items-center text-center border-r border-gray-100 last:border-0 hover:bg-[#d97706] group transition-colors duration-500">
              <item.icon size={40} className="text-[#d97706] mb-4 group-hover:text-white transition-colors" />
              <h4 className="text-xl font-bold text-[#1A0F0A] group-hover:text-white mb-2">{item.title}</h4>
              <p className="text-gray-500 group-hover:text-white/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FAVORITES SECTION --- */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-[#1A0F0A] mb-6 tracking-tighter">
            Our Signature <span className="text-[#d97706]">Blends</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#d97706] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.slice(0, 6).map((product, idx) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                <div className="absolute top-6 left-6">
                   <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#1A0F0A]">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-[#1A0F0A]">{product.name}</h3>
                  <span className="text-2xl font-black text-[#d97706]">৳{product.price}</span>
                </div>
                <p className="text-gray-500 mb-8 line-clamp-2">
                  Carefully roasted and brewed to perfection for an unforgettable taste.
                </p>
                <Link
                  to="/products"
                  className="w-full py-4 bg-[#1A0F0A] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#d97706] transition-all"
                >
                  <ShoppingBag size={18} /> Add to Order
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- MODERN FOOTER --- */}
      <footer className="bg-[#1A0F0A] text-white pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#d97706] p-2 rounded-lg">
                <Coffee className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter">COFFEE ZONE.</span>
            </div>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed">
              Crafting premium coffee experiences in the heart of Dhaka. Quality you can taste, ambiance you can feel.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#d97706]">Explore</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link to="/products" className="hover:text-white transition">Menu</Link></li>
              <li><Link to="/" className="hover:text-white transition">Our Story</Link></li>
              <li><Link to="/" className="hover:text-white transition">Locations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#d97706]">Connect</h4>
            <p className="text-gray-400 mb-2">Gulshan, Dhaka, BD</p>
            <p className="text-white font-bold">+880 123 456 789</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© 2026 COFFEE ZONE. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;