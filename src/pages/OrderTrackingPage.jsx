import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function OrderTrackingPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = () => {
      api.get(`/orders/${id}`).then(res => setOrder(res.data));
    };

    fetchOrder();
    const interval = setInterval(fetchOrder, 5000);

    return () => clearInterval(interval);
  }, [id]);

  if (!order)
    return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold">
        Order #{order.id}
      </h1>

      <p className="mt-4 text-lg font-semibold text-blue-600">
        {order.status}
      </p>
    </div>
  );
}
