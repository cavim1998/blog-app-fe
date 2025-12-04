'use client'

import Navbar from "@/components/Navbar"
import { useBlog } from "@/stores/Blog"
import { useUser } from '@/stores/User'
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from '@/components/ui/button'
import Card from "@/components/Blogs/Card"

const formSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters'),
  category: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Title must be at least 10 characters'),
  content: z.string().min(10, 'Title must be at least 10 characters'),
  thumbnail: z.string().min(10, 'Title must be at least 1 characters'),
})

const CreateArticlePage = () => {
  const router = useRouter()
  const storeBlog = useBlog()
  const storeUser = useUser()

  const { register, handleSubmit, watch, formState: {errors} } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })
  const title = watch('title')
  const category = watch('category')
  const description = watch('description')
  const thumbnail = watch('thumbnail')
  
  const makeArticle = async (data: z.infer<typeof formSchema>) => {
    try {
      const response = await storeBlog.postArticle({ ...data, author: storeUser.dataUser.name})
      if (response !== undefined) {
        alert('Success Create Article')
        router.push('/')
      } else {
        alert("Invalid Data")
      }
    } catch (error) {
      alert('Failed Create Article')
    }
  }

  return (
    <div>
      <Navbar />

      <div className="container mx-auto mt-6 pb-4">
        <form className="space-y-5" onSubmit={handleSubmit(makeArticle)}>
          <div className='space-y-3'>
            <Label>Title</Label>
            <Input {...register('title')} placeholder='Title' type="text" />
            {errors.title ? <p className="text-sm text-red-500">{errors.title.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Category</Label>
            <Input {...register('category')} placeholder='Category' type="text" />
            {errors.category ? <p className="text-sm text-red-500">{errors.category.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Short Description</Label>
            <Input {...register('description')} placeholder='Short Description' type="text" />
            {errors.description ? <p className="text-sm text-red-500">{errors.description.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Content</Label>
            <Input {...register('content')} placeholder='Content' type="text" />
            {errors.content ? <p className="text-sm text-red-500">{errors.content.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Thumbnail</Label>
            <Input {...register('thumbnail')} placeholder='Thumbnail' type="text" />
            {errors.thumbnail ? <p className="text-sm text-red-500">{errors.thumbnail.message}</p> : null}
          </div>

          <div>
            <h3>Preview</h3>
            <Card
              image={thumbnail}
              category={category}
              title={title}
              description={description}
              author={storeUser.dataUser.name}
              createdDate={new Date().getMilliseconds()}
            />
          </div>
          
          <Button disabled={storeBlog.isLoading}>
            { storeBlog.isLoading ? 'Loading...' : 'Create Article' }
          </Button>
        </form>
      </div>
    </div>
  )
}

export default CreateArticlePage