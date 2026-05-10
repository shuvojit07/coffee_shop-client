import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function PlaceOrder() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || res.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  // Add to Cart Logic
  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find((item) => item._id === product._id);
      if (isExist) {
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove or Decrease Quantity
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== id));
  };

  // Total Price Calculation
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
        
        {/* Left Side: Product List */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold mb-6 text-zinc-800">Choose Your Coffee</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-cover"
                />
                <div className="p-5">
                  <div className="flex justify-between items-center mb-1">
                    <h2 className="text-xl font-bold">{product.name}</h2>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase font-bold">
                      {product.category}
                    </span>
                  </div>
                  <p className="text-green-600 font-bold text-xl mb-4">৳ {product.price}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-zinc-900 text-white py-3 rounded-xl hover:bg-yellow-500 hover:text-black font-semibold transition duration-300"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Order Summary (Sticky) */}
        <div className="bg-white rounded-2xl shadow-xl p-6 h-fit sticky top-24 border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 pb-4 border-b">Order Summary</h2>

          {cart.length === 0 ? (
            <p className="text-gray-400 text-center py-10 italic">Your cart is empty</p>
          ) : (
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <div>
                    <h4 className="font-bold text-sm text-zinc-800">{item.name}</h4>
                    <p className="text-xs text-gray-500">
                      {item.quantity} x ৳{item.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-sm text-zinc-900">
                      ৳{item.price * item.quantity}
                    </span>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 font-medium">Total Amount:</span>
              <span className="text-2xl font-black text-zinc-900">৳ {totalPrice}</span>
            </div>
            <button 
              disabled={cart.length === 0}
              className={`w-full py-4 rounded-xl font-bold transition duration-300 ${
                cart.length === 0 
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-yellow-500 text-black hover:bg-yellow-400 shadow-lg shadow-yellow-200"
              }`}
            >
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;