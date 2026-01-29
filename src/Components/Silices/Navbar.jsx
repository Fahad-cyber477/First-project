import React from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "./CartSlice";
import Products from "./ProductsPage";

const Navbar = () => {
  const cartItems = useSelector((store) => store.Cart);

  console.log("Cart", cartItems);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-indigo-600">MyStore</h1>
          </div>

          {/* Pages Links */}
          <div className="hidden md:flex space-x-6">
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Home
            </a>
            <Link
              to="/products"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Products
            </Link>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Services
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Contact
            </a>
          </div>

          {/* Search Bar & Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-3 pr-10 py-1 border rounded-full border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <FaSearch className="absolute right-3 top-1.5 text-gray-400" />
            </div>

            {/* Cart Icon */}
            
            <Link to={"/BillPage"}><div className="relative">
              <FaShoppingCart className="text-gray-700 text-xl cursor-pointer hover:text-indigo-600 transition" />
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-700 focus:outline-none">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
