import { useEffect, useState } from "react";
import { 
  ShoppingBag, 
  TrendingUp, 
  Calendar, 
  Hash, 
  Layers, 
  CheckCircle2, 
  Clock, 
  ChevronRight 
} from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      // লেটেস্ট অর্ডার সবার আগে দেখানোর জন্য reverse করা হয়েছে
      const data = res.data.data || res.data;
      setOrders(Array.isArray(data) ? data.reverse() : []);
    } catch (error) {
      console.log(error);
    }
  };

  const totalRevenue = orders.reduce((total, order) => total + order.totalAmount, 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 lg:p-12">
        
        {/* --- DASHBOARD HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black text-[#1A0F0A] tracking-tighter">
              Order <span className="text-[#d97706]">Insights</span>
            </h1>
            <p className="text-slate-500 mt-3 font-medium flex items-center gap-2">
              <Calendar size={18} /> {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="flex gap-4">
             <div className="bg-white border border-slate-200 px-6 py-4 rounded-[2rem] shadow-sm flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-2xl text-[#d97706]">
                  <Layers size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Orders</p>
                  <h3 className="text-2xl font-black text-[#1A0F0A]">{orders.length}</h3>
                </div>
             </div>

             <div className="bg-[#1A0F0A] px-8 py-4 rounded-[2rem] shadow-xl shadow-slate-200 flex items-center gap-4 text-white">
                <div className="bg-white/10 p-3 rounded-2xl">
                  <TrendingUp size={24} className="text-[#d97706]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Total Revenue</p>
                  <h3 className="text-2xl font-black">৳{totalRevenue.toLocaleString()}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* --- ORDERS LIST --- */}
        <div className="grid grid-cols-1 gap-6">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div
                key={order._id}
                className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row">
                  
                  {/* Left: Info Section */}
                  <div className="bg-slate-50 lg:w-72 p-8 border-r border-slate-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[#d97706] mb-2">
                        <Hash size={16} strokeWidth={3} />
                        <span className="text-xs font-black uppercase tracking-tighter">Token {order.tokenNo?.split('-')[1] || 'N/A'}</span>
                      </div>
                      <h2 className="text-4xl font-black text-[#1A0F0A]">Table {order.tableNo}</h2>
                    </div>

                    <div className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest w-fit ${
                      order.paymentStatus === "paid" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-amber-100 text-amber-700"
                    }`}>
                      {order.paymentStatus === "paid" ? <CheckCircle2 size={14}/> : <Clock size={14}/>}
                      {order.paymentStatus}
                    </div>
                  </div>

                  {/* Right: Items Details */}
                  <div className="flex-1 p-8">
                    <div className="flex flex-wrap gap-y-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 w-full md:w-1/2 lg:w-1/3">
                          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-black text-[#1A0F0A]">
                            {item.quantity}x
                          </div>
                          <div>
                            <p className="font-bold text-[#1A0F0A] leading-tight">{item.name}</p>
                            <p className="text-slate-400 text-xs font-medium">৳{item.price} per unit</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Grand Total</span>
                        <span className="text-3xl font-black text-[#d97706]">৳{order.totalAmount}</span>
                      </div>
                      
                      <button className="flex items-center gap-2 text-slate-400 font-bold text-sm hover:text-[#1A0F0A] transition-colors group-hover:translate-x-1 duration-300">
                        View Details <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-slate-200">
              <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={40} className="text-slate-200" />
              </div>
              <h2 className="text-2xl font-black text-slate-300 uppercase tracking-tighter">No Orders Recorded Yet</h2>
              <p className="text-slate-400 mt-2 font-medium">Once a customer orders, it will appear here in real-time.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;