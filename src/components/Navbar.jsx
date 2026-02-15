import { Link, useLocation } from "react-router-dom";

export default function Navbar({ cart }) {
  const location = useLocation();

  const totalItems = cart
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const navLinkStyle = (path) =>
    `px-3 py-2 rounded-lg transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
    }`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 tracking-wide"
        >
          🍔 Food Delivery
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4">

          <Link to="/" className={navLinkStyle("/")}>
            Menu
          </Link>

          <Link to="/orders" className={navLinkStyle("/orders")}>
            Orders
          </Link>

          {/* Cart */}
          <Link
            to="/checkout"
            className="relative px-3 py-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition"
          >
            🛒 Cart

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
}
