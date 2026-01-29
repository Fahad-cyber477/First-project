import React, {useContext} from 'react';

import { CartContext} from "../Cart/Cart2";

const Cart = () => {
  const cart = useContext (CartContext);

  const total = cart.item.reduce((a, b) => a + b.price, 0 );

  return (
    <div>

      <h1>Cart</h1>

      {
        cart &&
         cart.item.map((item) => (
          <li>

            {item.name} - ${item.price}

          </li>
        ))
      }

       

        <h5>Total Bill: ${total} </h5>
      


    </div>
  )
};

export default Cart


// import React, { useContext } from 'react'
// import { CartContext } from "../Cart/Cart2"

// const Cart = () => {
//   const cart = useContext(CartContext)
  
//   const total = cart.item.reduce((a, b) => a + b.price, 0 )

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-4">

//       {/* Card */}
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">

//         <h1 className="text-2xl font-extrabold text-gray-800 text-center mb-6">
//           🛒 Your Cart
//         </h1>

//         {/* Items */}
//         <ul className="space-y-3 mb-6">
//           {
//             cart &&
//             cart.item.map((item, index) => (
//               <li 
//                 key={index}
//                 className="flex justify-between items-center bg-gray-100 rounded-lg px-4 py-2"
//               >
//                 <span className="font-medium text-gray-700">
//                   {item.name}
//                 </span>

//                 <span className="font-semibold text-indigo-600">
//                   ${item.price}
//                 </span>
//               </li>
//             ))
//           }
//         </ul>

//         {/* Total */}
//         <div className="border-t pt-4 text-center">
//           <h5 className="text-xl font-bold text-gray-800">
//             Total Bill: 
//             <span className="text-indigo-600"> ${total}</span>
//           </h5>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Cart
