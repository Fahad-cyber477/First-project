import React from 'react'

const PostCard = (props) => {
  return (
    <div className="w-[320px] min-h-[220px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col justify-between">
      
      {/* Post ID */}
      <span className="text-sm font-semibold text-indigo-600 mb-2">
        Post #{props.id}
      </span>

      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
        {props.title}
      </h2>

      {/* Body */}
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
        {props.body}
      </p>

    </div>
  )
}

export default PostCard
