import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { CheckCircle, Trash2, Coffee, DollarSign, ShoppingBag, Clock } from "lucide-react";

function SellerDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data.data || res.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsPaid = async (id) => {
    try {
      await api.put(`/orders/${id}`, { paymentStatus: "paid" });
      fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await api.delete(`/orders/${id}`);
        fetchOrders();
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Calculations
  const totalSales = orders.reduce((total, order) => total + order.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.paymentStatus !== "paid").length;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Seller Dashboard
            </h1>
            <p className="text-slate-500 font-medium">
              Welcome back! Here's what's happening today.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-slate-200">
             <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
             </div>
             <div className="pr-4">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Total Revenue</p>
                <h2 className="text-2xl font-bold text-slate-800">৳ {totalSales.toLocaleString()}</h2>
             </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <StatCard icon={<ShoppingBag size={20}/>} label="Total Orders" value={orders.length} color="blue" />
            <StatCard icon={<Clock size={20}/>} label="Pending Payments" value={pendingOrders} color="orange" />
            <StatCard icon={<Coffee size={20}/>} label="Active Tables" value={[...new Set(orders.map(o => o.tableNo))].length} color="purple" />
        </div>

        {/* Orders Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading orders...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                
                {/* Order Card Header */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm">
                        <span className="text-xl font-bold text-slate-700">{order.tableNo}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">Table {order.tableNo}</h3>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-tight">Token: #{order.tokenNo}</p>
                    </div>
                  </div>
                  <StatusBadge status={order.paymentStatus} />
                </div>

                {/* Items List */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <div className="flex gap-3">
                            <span className="text-slate-400 font-bold">{item.quantity}x</span>
                            <span className="font-semibold text-slate-700">{item.name}</span>
                        </div>
                        <span className="text-slate-600 font-medium">৳ {item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <hr className="my-6 border-dashed border-slate-200" />

                  {/* Card Footer */}
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase mb-1">Amount Due</p>
                      <p className="text-3xl font-black text-slate-900">৳ {order.totalAmount}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      {order.paymentStatus !== "paid" && (
                        <button
                          onClick={() => markAsPaid(order._id)}
                          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg font-bold transition-all shadow-sm active:scale-95"
                        >
                          <CheckCircle size={18} /> Paid
                        </button>
                      )}
                      <button
                        onClick={() => deleteOrder(order._id)}
                        className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Helper Component: Stat Card
const StatCard = ({ icon, label, value, color }) => {
    const colors = {
        blue: "bg-blue-50 text-blue-600",
        orange: "bg-orange-50 text-orange-600",
        purple: "bg-purple-50 text-purple-600"
    };
    return (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${colors[color]}`}>{icon}</div>
            <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="text-xl font-bold text-slate-800">{value}</p>
            </div>
        </div>
    );
};

// Helper Component: Status Badge
const StatusBadge = ({ status }) => {
  const isPaid = status === "paid";
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
      isPaid ? "bg-green-100 text-green-700 border border-green-200" : "bg-amber-100 text-amber-700 border border-amber-200"
    }`}>
      {status}
    </span>
  );
};

export default SellerDashboard;