import { useEffect ,useState} from "react";
import api from "../api/api";
import MenuCard from "../components/MenuCard";
import { useNavigate } from "react-router-dom";

export default function MenuPage({ cart, setCart }) {
  const [menu, setMenu] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/menu").then(res => setMenu(res.data));
  }, []);

  const handleAddToCart = (item, qty) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);

      if (existing) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + qty }
            : i
        );
      }

     return [
  ...prev,
  { ...item, price: Number(item.price), quantity: qty }
];

    });
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">

      {/* Cart Summary */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg flex justify-between items-center">
        <h2 className="text-lg font-semibold">
          Cart Items: {cart.length}
        </h2>
        <h2 className="text-lg font-bold text-blue-600">
          Total: ₹{totalAmount}
        </h2>

        {cart.length > 0 && (
          <button
            onClick={() => navigate("/checkout")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Checkout
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {menu.map(item => (
         <MenuCard
  key={item.id}
  item={item}
  cart={cart}
  setCart={setCart}
/>

        ))}
      </div>
    </div>
  );
}
