import React, { useReducer } from 'react'

const ReducerCounter = () => {

    const initialState = 0;

    const reducer = (state, action) => {

        // console.log(state, action);

        if (action.type === "Increment"){
            return state + 1
        };

        if(action.type === "Decrement"){
            return state -1
        }
        

    }

    
    

    const [state, dispatch] = useReducer(reducer, initialState)
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-72 text-center">

        <h2 className="text-2xl font-semibold mb-4 text-black">
          UseReducer Counter
        </h2>

        <h1 className="text-5xl font-bold mb-6 text-gray-800">
          {state}
        </h1>

        <div className="flex gap-4">

          {/* Increment */}
          <button
            onClick={() => dispatch({type: "Increment"})}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white text-3xl font-bold py-3 rounded-xl transition"
          >
            +
          </button>

          {/* Decrement */}
          <button
            onClick={() => dispatch({type:"Decrement"})}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white text-3xl font-bold py-3 rounded-xl transition"
          >
            −
          </button>

        </div>

      </div>

    </div>
  )
}

export default ReducerCounter
