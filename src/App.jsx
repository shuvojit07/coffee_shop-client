import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import SellerDashboard from "./pages/SellerDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/products"
        element={<Products />}
      />

      <Route
        path="/orders"
        element={<Orders />}
      />

      <Route
        path="/dashboard"
        element={<SellerDashboard />}
      />
    </Routes>
  );
}

export default App;