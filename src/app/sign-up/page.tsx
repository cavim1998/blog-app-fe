'use client'

import { useUser } from '@/stores/User'
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from '@/components/ui/button'

const formSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

const SignUp = () => {
  const router = useRouter()
  const storeUser = useUser()

  const { register, handleSubmit, formState: {errors} } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })

  const signUp = async (data: z.infer<typeof formSchema>) => {
    try {
      const response = await storeUser.callSignUp(data)
      if (response !== undefined) {
      alert('Success Sign Up')
      router.push('/sign-in')
      } else {
        alert("Invalid login or password")
      }
    } catch (error) {
      alert('Failed Sign Up')
    }
  }

  return (
    <div className='flex items-center justify-center h-screen'>
      <div className="border w-fit mx-auto p-10 rounded-xl space-y-5">
        <form className="space-y-5" onSubmit={handleSubmit(signUp)}>
          <div className='space-y-3'>
            <Label>Email</Label>
            <Input {...register('email')} placeholder='Email' type="email" />
            {errors.email ? <p className="text-sm text-red-500">{errors.email.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Name</Label>
            <Input {...register('name')} placeholder='Name' />
            {errors.name ? <p className="text-sm text-red-500">{errors.name.message}</p> : null}
          </div>
          <div className='space-y-3'>
            <Label>Password</Label>
            <Input {...register('password')} placeholder='Password' type="password" />
            {errors.password ? <p className="text-sm text-red-500">{errors.password.message}</p> : null}
          </div>
          <Button disabled={storeUser.isLoading}>
            { storeUser.isLoading ? 'Loading...' : 'Register' }
          </Button>
        </form>
      </div>
    </div>
  )
}

export default SignUp