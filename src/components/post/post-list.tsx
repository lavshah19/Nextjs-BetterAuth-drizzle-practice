import { PostListProps } from '@/lib/types'
import React from 'react'
import PostCard from './post-card'


const PostList = ({posts}:PostListProps) => {
    
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-11'>
{
    posts.map((post)=>(<PostCard key={post.id} post={post}/>))
}
    </div>
  )
}

export default PostList