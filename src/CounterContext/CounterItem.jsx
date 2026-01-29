// import React,{useContext} from 'react'

// import {CounterContext} from "../CounterContext/Counter";

// const CounterItem = (props) => {

//     const counter = useContext(CounterContext);
//     console.log("CounterCart", counter);
    

    
//   return (
//     <div>

//         <p>Item Name: {props.name}</p>
//         <p>Price: ${props.price}</p>
//         <button onClick={ () =>
//              counter.setData([...counter.data, 
//              {name: props.name, price: props.price}])}>Add to Card</button>
      
//     </div>
//   )
// }

// export default CounterItem






import React, { useContext } from 'react';
import { CounterContext } from "../CounterContext/Counter";

const CounterItem = (props) => {
  const counter = useContext(CounterContext);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-72 hover:shadow-2xl transition duration-300">
      
      <p className="text-lg font-semibold text-gray-800 mb-2">
        {props.name}
      </p>

      <p className="text-gray-600 mb-4">
        Price: <span className="font-bold text-green-600">${props.price}</span>
      </p>

      <button
        onClick={() =>
          counter.setData([
            ...counter.data,
            { name: props.name, price: props.price }
          ])
        }
        className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 active:scale-95 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default CounterItem;
