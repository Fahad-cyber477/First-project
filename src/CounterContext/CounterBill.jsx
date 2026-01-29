// import React, {useContext} from 'react';
// import { CounterContext } from "../CounterContext/Counter";

// const CounterBill = () => {

// const counter = useContext(CounterContext);

// const total = counter.data.reduce((a, b) => a + b.price, 0);

//   return (
//     <div>

//         <h1>Cart Item</h1>

//         {
//             counter.data.map((item ,index) => (
//             <li key={index}>
//                 {item.name} - ${item.price}</li>))
//         }

// {/* {counter.data.map((item, index) => (
//   <li key={index}>
//     {item.name} - ${item.price}
//   </li>
// ))} */}

//         <p>Total Bill: ${total}</p>

//     </div>
//   )
// }

// export default CounterBill

import React, { useContext } from "react";
import { CounterContext } from "../CounterContext/Counter";

const CounterBill = () => {
  const counter = useContext(CounterContext);

  console.log("new data", counter);

  const total = counter?.data.reduce((a, b) => a + b.price, 0);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-auto mt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        🛒 Cart Items
      </h1>

      {counter?.data?.length > 0 ? (
        <ul className="space-y-3">
          {counter?.data?.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg"
            >
              <span className="font-medium text-gray-700">{item.name}</span>
              <span className="font-semibold text-green-600">
                ${item.price}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">Cart is empty</p>
      )}

      <div className="border-t mt-4 pt-4 flex justify-between items-center">
        <span className="text-lg font-semibold text-gray-800">Total</span>
        <span className="text-xl font-bold text-indigo-600">${total}</span>
      </div>
    </div>
  );
};

export default CounterBill;
