import React, {useContext} from 'react'

import {CartContext} from "../Cart/Cart2"



const Item = (props) => {

    const cart = useContext (CartContext);
    console.log("cart", cart);
    
  return (
    <div>

        <h1>{props.name}</h1>
        <p>Price: ${props.price}</p>
        <button onClick={ () => cart.setItem([...cart.item, 
          {name: props.name, price: props.price}])}>Add to Card</button>
      


    </div>
  )
}

export default Item



// import React, { useContext } from 'react'
// import { CartContext } from "../Cart/Cart2"

// const Item = (props) => {

//   const cart = useContext(CartContext)
//   console.log("cart", cart)

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 w-72 hover:scale-105 transition-transform duration-300">

//       {/* Item Name */}
//       <h1 className="text-xl font-bold text-gray-800 mb-2">
//         {props.name}
//       </h1>

//       {/* Price */}
//       <p className="text-lg text-indigo-600 font-semibold mb-4">
//         Price: ${props.price}
//       </p>

//       {/* Add to Cart Button */}
//       <button
//         onClick={() =>
//           cart.setItem([
//             ...cart.item,
//             { name: props.name, price: props.price }
//           ])
//         }
//         className="w-full py-2 rounded-xl bg-indigo-500 text-white font-semibold
//                    hover:bg-indigo-600 transition duration-300 shadow-md"
//       >
//         🛒 Add to Cart
//       </button>

//     </div>
//   )
// }

// export default Item
