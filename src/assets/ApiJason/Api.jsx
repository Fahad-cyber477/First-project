import React, { useEffect, useState } from 'react'
import { getPost } from './Index'
import PostCard from './PostCard'

const Api = () => {

  const [posts, setPosts] = useState([])

  useEffect(() => {
    getPost().then((data) => {
      setPosts(data)
    })
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* 👇 THIS IS THE IMPORTANT PART */}
      <div className="flex flex-wrap gap-6 justify-center">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            body={post.body}
          />
        ))}
      </div>

    </div>
  )
}

export default Api
