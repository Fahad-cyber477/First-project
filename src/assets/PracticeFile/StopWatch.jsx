import React, { useEffect, useState } from 'react'

const StopWatch = () => {

  const [Time, SetTime] = useState(0)

  useEffect(() => {
    const Timer = setInterval(() => SetTime(Time + 1), 1000)

    return () => clearInterval(Timer)
  }, [Time])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient- to-purple-700">
      
      <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-80">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          ⏱ Stop Watch
        </h1>

        <p className="text-xl text-gray-600 mb-6">
          Current Time
        </p>

        <div className="text-5xl font-extrabold text-indigo-600 mb-6">
          {Time}s
        </div>

        <div className="flex justify-center gap-4">
          <button className="px-5 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition">
            Start
          </button>

          <button className="px-5 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition">
            Stop
          </button>
        </div>

      </div>
    </div>
  )
}

export default StopWatch
