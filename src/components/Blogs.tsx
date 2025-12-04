'use client'

import { useEffect } from 'react'
import { useBlog } from "@/stores/Blog"
import Card from "./Blogs/Card"
import { Spinner } from './ui/spinner'

const Blogs = () => {
  const storeBlog = useBlog()

  useEffect(() => {
    storeBlog.getBlogs()
  }, [])

  return (
    <div className='container mx-auto flex items-center justify-around gap-5 flex-wrap mt-6'>
      { storeBlog.isLoading ? <Spinner className='mx-auto w-14 h-14' /> : null }
      {
        storeBlog.list.map((item) => {
          return <Card
            key={item.objectId}
            image={item.thumbnail}
            category={item.category}
            title={item.title}
            description={item.description}
            author={item.author}
            createdDate={item.created}
          />
        })
      }
    </div>
  )
}

export default Blogs