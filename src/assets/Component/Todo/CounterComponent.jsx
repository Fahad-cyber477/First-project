import React, { useState } from 'react'

const CounterComponent = () => {

  const [Count, SetCount] = useState(15)

  return (
    <div className="min-h-screen flex items-center justify-center ">
      
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-80 text-center">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          🔢 Counter App
        </h1>

        <p className="text-xl text-gray-600 mb-2">
          Count Value
        </p>

        <div className="text-5xl font-extrabold text-indigo-600 mb-3">
          {Count}
        </div>

        <h2
          className={`text-lg font-semibold mb-6 ${
            Count % 2 === 0 ? 'text-green-600' : 'text-red-600'
          }`}
        >
          Number is {Count % 2 === 0 ? 'Even' : 'Odd'}
        </h2>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => SetCount(Count + 1)}
            className="px-5 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
          >
            Increment
          </button>

          <button
            onClick={() => SetCount(Count - 1)}
            className="px-5 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
          >
            Decrement
          </button>
        </div>

      </div>
    </div>
  )
}

export default CounterComponent
