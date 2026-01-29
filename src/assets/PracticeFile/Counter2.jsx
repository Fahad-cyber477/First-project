// import React, { useState } from 'react'

// const Counter2 = () => {


//     const [count , setCount] = useState (0);

//     // console.log(count);
    
//   return (
//     <div>

//         <button onClick={ () => setCount(count + 1)}>Inc</button>

//         <h1>{count}</h1>

//         <button onClick={ () => setCount(count - 1)}>Dec</button>

        
      
//     </div>
//   )
// }

// export default Counter2

import React, { useState } from 'react'

const Counter2 = () => {

  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-72 text-center">

        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          {count}
        </h1>

        <div className="flex justify-between gap-4">
          <button
            onClick={() => setCount(prev => prev - 1)}
            className="w-full py-2 rounded-xl bg-red-500 text-white font-semibold
                       hover:bg-red-600 transition duration-300"
          >
            −
          </button>

          <button
            onClick={() => setCount(prev => prev + 1)}
            className="w-full py-2 rounded-xl bg-green-500 text-white font-semibold
                       hover:bg-green-600 transition duration-300"
          >
            +
          </button>
        </div>

      </div>
    </div>
  )
}

export default Counter2

