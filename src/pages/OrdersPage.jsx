import { useEffect, useState } from "react";
import api from "../api/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div
            key={order.id}
            className="mb-6 p-5 bg-white shadow rounded-lg"
          >
            <div className="flex justify-between">
              <h2 className="text-lg font-semibold">
                Order #{order.id}
              </h2>

              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded">
                {order.status}
              </span>
            </div>

            <p className="mt-2">
              <strong>Name:</strong> {order.customer_name}
            </p>
            <p>
              <strong>Address:</strong> {order.address}
            </p>
            <p>
              <strong>Phone:</strong> {order.phone}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.created_at).toLocaleString()}
            </p>

            {/* Items */}
            <div className="mt-4 border-t pt-4">
              <h3 className="font-semibold mb-2">Items:</h3>

              {order.items.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between mb-2"
                >
                  <span>
                    Menu ID: {item.menu_id} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.line_total}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-4 text-right font-bold text-green-600">
              Total: ₹{order.total_amount}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
