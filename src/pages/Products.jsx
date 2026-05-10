import { useEffect, useState } from "react";
import { 
  ShoppingBasket, Plus, Minus, ShoppingBag, 
  Utensils, ArrowRight, Printer 
} from "lucide-react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [tableNo, setTableNo] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || res.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // --- Invoice Print Function ---
  const printInvoices = (orderData) => {
    const printWindow = window.open("", "_blank");
    const itemsHtml = orderData.items.map(item => `
      <tr style="border-bottom: 1px solid #eee;">
        <td style="padding: 8px 0;">${item.name} x ${item.quantity}</td>
        <td style="padding: 8px 0; text-align: right;">৳${item.price * item.quantity}</td>
      </tr>
    `).join("");

    const commonStyles = `
      <style>
        body { font-family: 'Courier New', Courier, monospace; font-size: 14px; padding: 20px; color: #333; }
        .invoice-box { border: 1px dashed #444; padding: 15px; width: 300px; margin: 0 auto 50px auto; }
        .header { text-align: center; border-bottom: 2px solid #000; margin-bottom: 10px; }
        .total { font-weight: bold; font-size: 18px; border-top: 2px solid #000; margin-top: 10px; padding-top: 10px; display: flex; justify-content: space-between; }
        .badge { background: #000; color: #fff; padding: 3px 8px; font-size: 12px; border-radius: 4px; }
        @media print { .no-print { display: none; } }
      </style>
    `;

    const invoiceTemplate = (title) => `
      <div class="invoice-box">
        <div class="header">
          <h2>COFFEE ZONE</h2>
          <span class="badge">${title}</span>
          <p>Table: ${orderData.tableNo} | ${new Date().toLocaleTimeString()}</p>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          ${itemsHtml}
        </table>
        <div class="total">
          <span>TOTAL:</span>
          <span>৳${orderData.totalAmount}</span>
        </div>
        <p style="text-align: center; margin-top: 15px; font-size: 11px;">${orderData.tokenNo}</p>
      </div>
    `;

    printWindow.document.write(`
      <html>
        <head>${commonStyles}</head>
        <body>
          ${invoiceTemplate("BUYER COPY")}
          <hr style="border: 1px dashed #ccc; margin: 40px 0;" class="no-print" />
          ${invoiceTemplate("SELLER COPY (KITCHEN)")}
          <script>
            window.onload = () => {
              window.print();
              window.close();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const confirmOrder = async () => {
    if (!tableNo) { alert("Please select table number"); return; }
    if (cart.length === 0) { alert("Cart is empty"); return; }

    const orderData = {
      tokenNo: `TK-${Date.now()}`,
      tableNo,
      items: cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
      totalAmount: cart.reduce((total, item) => total + item.price * item.quantity, 0),
      paymentStatus: "unpaid",
    };

    try {
      await api.post("/orders", orderData);
      printInvoices(orderData); // প্রিন্ট ফাংশন কল
      setCart([]);
      setTableNo("");
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      setCart(cart.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => item._id === id ? { ...item, quantity: item.quantity + delta } : item).filter(i => i.quantity > 0));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />
      <main className="max-w-[1400px] mx-auto px-4 py-12 lg:px-8 flex flex-col lg:flex-row gap-10">
        
        {/* Product Grid */}
        <div className="flex-1">
          <h1 className="text-4xl font-black text-[#1A0F0A] mb-10 tracking-tight">Our Premium <span className="text-[#d97706]">Menu</span></h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <img src={product.image} className="h-48 w-full object-cover rounded-2xl mb-4" alt="" />
                <h3 className="font-bold text-lg text-[#1A0F0A]">{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-black">৳{product.price}</span>
                  <button onClick={() => addToCart(product)} className="bg-[#1A0F0A] text-white p-2 rounded-xl hover:bg-[#d97706] transition-all">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- FIXED/STICKY CART --- */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 flex flex-col sticky top-8 h-[calc(100vh-100px)]">
            
            {/* Header */}
            <div className="p-6 border-b border-gray-50 flex items-center gap-3">
              <ShoppingBasket className="text-[#d97706]" />
              <h2 className="text-xl font-black text-[#1A0F0A]">Current Order</h2>
            </div>

            {/* Middle: Scrollable Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              <div className="mb-6">
                <label className="text-[10px] font-bold uppercase text-gray-400 mb-2 block tracking-widest">Select Table</label>
                <select 
                  value={tableNo} 
                  onChange={(e) => setTableNo(e.target.value)}
                  className="w-full bg-gray-50 border-none py-3 px-4 rounded-xl font-bold text-sm focus:ring-2 focus:ring-[#d97706]"
                >
                  <option value="">Table No</option>
                  {[...Array(15)].map((_, i) => <option key={i} value={i + 1}>Table 0{i+1}</option>)}
                </select>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-10 opacity-30 font-medium italic">Cart is empty</div>
              ) : (
                cart.map((item) => (
                  <div key={item._id} className="flex items-center justify-between">
                    <div className="flex-1 pr-2">
                      <h4 className="font-bold text-sm text-[#1A0F0A] leading-tight">{item.name}</h4>
                      <p className="text-[#d97706] font-bold text-xs">৳{item.price * item.quantity}</p>
                    </div>
                    <div className="flex items-center bg-gray-50 rounded-lg p-1 gap-2">
                      <button onClick={() => updateQty(item._id, -1)} className="w-6 h-6 bg-white rounded flex items-center justify-center hover:text-red-500 shadow-sm"><Minus size={12}/></button>
                      <span className="text-xs font-black">{item.quantity}</span>
                      <button onClick={() => updateQty(item._id, 1)} className="w-6 h-6 bg-white rounded flex items-center justify-center hover:text-green-600 shadow-sm"><Plus size={12}/></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer: Always at Bottom */}
            {cart.length > 0 && (
              <div className="p-6 bg-gray-50/50 border-t border-dashed border-gray-200 rounded-b-[2rem]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-tighter">Total</span>
                  <span className="text-2xl font-black text-[#1A0F0A]">৳{cart.reduce((t, i) => t + i.price * i.quantity, 0)}</span>
                </div>
                <button
                  onClick={confirmOrder}
                  className="w-full bg-[#1A0F0A] hover:bg-[#d97706] text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-lg active:scale-95"
                >
                  Place My Order <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d97706; border-radius: 10px; }
      `}</style>
    </div>
  );
}

export default Products;