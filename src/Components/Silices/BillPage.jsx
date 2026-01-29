import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { useSelector , useDispatch } from "react-redux";
import {increaseQty,decreaseQty,removeProduct} from "../Silices/CartSlice"


const BillPage = () => {
  
  const cartItems = useSelector((state) => state.Cart)

  const dispatch = useDispatch()

  const grandTotal = cartItems.reduce((acc , curr)=>{

    return acc += curr.qty * curr.price

  },0)


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        🧾 Your Bill
      </h1>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 gap-4 p-4 font-semibold text-gray-600 bg-gray-100">
          <span className="col-span-2">Product</span>
          <span>Unit Price</span>
          <span>Qty</span>
          <span>Subtotal</span>
          <span className="text-center">Remove</span>
        </div>

        {/* Rows */}
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-6 gap-4 items-center p-4 border-b"
          >
            {/* Product */}
            <div className="col-span-2 flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <p className="font-medium text-gray-800">{item.name}</p>
            </div>

            {/* Price */}
            <p className="font-semibold">${item.price}</p>

            {/* Qty */}
            <div className="flex items-center gap-3">
              <button
                 onClick={()=>dispatch(decreaseQty(item.id))}
                className="px-3 py-1 border rounded-lg hover:bg-gray-100"
              >
                −
              </button>
              <span className="font-semibold">{item.qty}</span>
              <button
               onClick={()=>dispatch(increaseQty(item.id))}
                className="px-3 py-1 border rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <p className="font-semibold text-blue-600">
              ${item.price * item.qty}
            </p>

            {/* Delete */}
            <button
               onClick={() => dispatch(removeProduct(item.id))}
              className="text-red-500 hover:text-red-700 flex justify-center"
            >
              <FiTrash2 size={20} />
            </button>
          </div>
        ))}

        {/* Footer */}
        <div className="flex justify-between items-center p-6 bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-700">
            Grand Total:
          </h2>
          <p className="text-2xl font-bold text-blue-600">
            ${grandTotal}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BillPage;