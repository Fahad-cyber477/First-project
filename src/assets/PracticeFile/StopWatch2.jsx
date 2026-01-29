// import React, { useEffect, useState } from 'react'

// const StopWatch2 = () => {

//   const [time, SetTime] = useState(0)

//   useEffect ( () => {

//     const Timer = setInterval ( () => SetTime (time + 1), 1000);

//     return () => clearInterval (Timer)





//   }, [time])


//   return (
//     <div>
//         <h1>StopWatch</h1>
//       <h1>{time}</h1>
//     </div>
//   )
// }

// export default StopWatch2

import React, { useEffect, useState } from 'react'

const StopWatch2 = () => {

  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    let timer

    if (isRunning) {
      timer = setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    }

    return () => clearInterval(timer)
  }, [isRunning])

  // time format (mm:ss)
  const minutes = String(Math.floor(time / 60)).padStart(2, '0')
  const seconds = String(time % 60).padStart(2, '0')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600">

      <div className="bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-10 w-80 text-center border border-white/30">

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-white tracking-wide mb-6">
          ⏱ StopWatch
        </h1>

        {/* Time Display */}
        <div className="text-5xl font-mono text-white mb-8">
          {minutes}:{seconds}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-full py-2 rounded-xl bg-green-500 text-white font-semibold
                       hover:bg-green-600 transition duration-300 shadow-lg"
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>

          <button
            onClick={() => setTime(0)}
            className="w-full py-2 rounded-xl bg-red-500 text-white font-semibold
                       hover:bg-red-600 transition duration-300 shadow-lg"
          >
            Reset
          </button>
        </div>

      </div>
    </div>
  )
}

export default StopWatch2

