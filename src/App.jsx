import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import MenuPage from "./pages/MenuPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import Navbar from "./components/Navbar";
import OrdersPage from "./pages/OrdersPage";

export default function App() {
  const [cart, setCart] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route
          path="/"
          element={<MenuPage cart={cart} setCart={setCart} />}
        />
        <Route
          path="/checkout"
          element={<CheckoutPage cart={cart} setCart={setCart} />}
        />
        <Route path="/order/:id" element={<OrderTrackingPage />} />
        <Route path="/orders" element={<OrdersPage />} />

      </Routes>
    </div>
  );
}
