export default function MenuCard({ item, cart, setCart }) {

  const cartItem = cart.find(i => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const imagePath = item.image_url
    ? item.image_url.replace(/\\/g, "/")
    : "";

  const increaseQty = () => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);

      if (existing) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const decreaseQty = () => {
    setCart(prev =>
      prev
        .map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter(i => i.quantity > 0)
    );
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">

      <img
        src={`http://localhost:8000/${imagePath}`}
        alt={item.name}
        className="h-40 w-full object-cover rounded-lg"
      />

      <h2 className="mt-3 text-lg font-semibold">{item.name}</h2>

      <p className="text-sm text-gray-500">
        {item.description || "No description available"}
      </p>

      <div className="flex justify-between items-center mt-3">
        <span className="text-blue-600 font-bold">
          ₹{item.price}
        </span>

        {/* If item is in cart show + - controls */}
        {quantity > 0 ? (
          <div className="flex items-center gap-2">
            <button
              onClick={decreaseQty}
              className="px-2 bg-gray-200 rounded"
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={increaseQty}
              className="px-2 bg-gray-200 rounded"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={increaseQty}
            className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
