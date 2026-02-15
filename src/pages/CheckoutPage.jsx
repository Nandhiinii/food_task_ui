import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function CheckoutPage({ cart, setCart }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customer_name: "",
    address: "",
    phone: ""
  });

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = async () => {
    if (!form.customer_name || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      const response = await api.post("/orders", {
        ...form,
        items: cart.map(item => ({
          menu_id: item.id,
          quantity: item.quantity
        }))
      });

      setCart([]);
      navigate(`/order/${response.data.id}`);
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded-lg mt-10">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>

      {/* Cart Items */}
      <div className="mb-4">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}

        <div className="border-t pt-2 font-bold flex justify-between">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>
      </div>

      {/* Form */}
      <input
        placeholder="Full Name"
        className="w-full border p-2 mb-3 rounded"
        onChange={e => setForm({...form, customer_name: e.target.value})}
      />

      <input
        placeholder="Address"
        className="w-full border p-2 mb-3 rounded"
        onChange={e => setForm({...form, address: e.target.value})}
      />

      <input
        placeholder="Phone"
        className="w-full border p-2 mb-3 rounded"
        onChange={e => setForm({...form, phone: e.target.value})}
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Place Order
      </button>
    </div>
  );
}
