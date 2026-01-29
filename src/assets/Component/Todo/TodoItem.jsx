import React from 'react'

const TodoItem = (props) => {
  return (
    <div className="w-[40%] min-h-[80px] bg-white rounded-xl shadow-lg p-4 flex items-center justify-between mb-4 mx-auto">
      
      {/* Left: Checkbox + Text */}
      <div className="flex items-center gap-4">
        {/* Checkbox only if not completed */}
        {!props.completed && (
          <input
            type="checkbox"
            className="w-5 h-5 text-green-500 accent-green-500"
          />
        )}

        {/* Todo Text */}
        <p
          className={`text-gray-800 font-medium ${
            props.completed ? 'line-through text-gray-400' : ''
          }`}
        >
          {props.text}
        </p>
      </div>

      {/* Right: More options */}
      <p className="text-gray-400 text-xl cursor-pointer hover:text-gray-600 transition">
        ...
      </p>
    </div>
  )
}

export default TodoItem
