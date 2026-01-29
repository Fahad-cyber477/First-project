import React from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../Silices/CartSlice";

const EProductsPage = () => {
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 1199,
      quantity: 10,
      qty: 1,
      image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: 999,
      quantity: 15,
      qty: 1,
      image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
    },
    {
      id: 3,
      name: "MacBook Air M2",
      price: 1299,
      quantity: 7,
      qty: 1,
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg",
    },
    {
      id: 4,
      name: "Dell XPS 13",
      price: 1099,
      quantity: 8,
      qty: 1,
      image: "https://images.pexels.com/photos/7974/pexels-photo.jpg",
    },
    {
      id: 5,
      name: "Apple Watch Series 9",
      price: 399,
      quantity: 20,
      qty: 1,
      image: "https://images.pexels.com/photos/277394/pexels-photo-277394.jpeg",
    },
    {
      id: 6,
      name: "AirPods Pro",
      price: 249,
      quantity: 25,
      qty: 1,
      image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
    },
    {
      id: 7,
      name: "Sony WH-1000XM5",
      price: 349,
      quantity: 12,
      qty: 1,
      image: "https://images.pexels.com/photos/3394658/pexels-photo-3394658.jpeg",
    },
    {
      id: 8,
      name: "iPad Pro",
      price: 899,
      quantity: 9,
      qty: 1,
      image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg",
    },
    {
      id: 9,
      name: "Logitech MX Master 3",
      price: 99,
      quantity: 30,
      qty: 1,
      image: "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg",
    },
    {
      id: 10,
      name: "Mechanical Keyboard",
      price: 149,
      quantity: 18,
      qty: 1,
      image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg",
    },
  ];
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        🛒 Our Products
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            {/* Image */}
            <img
              src={product.image}
              alt={product.name}
              className="h-40 w-full object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h2>

              <p className="text-blue-600 font-bold mt-2">
                ${product.price}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Available: {product.quantity}
              </p>

              <div className="flex items-center justify-between mt-5">
                <span className="text-sm text-gray-600">
                  Qty: {product.qty}
                </span>

                <button onClick={() => dispatch(addProduct(product))} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EProductsPage;