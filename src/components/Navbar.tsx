'use client'

import Link from "next/link"
import { useUser } from '@/stores/User'
import { useBlog } from "@/stores/Blog"
import { Input } from "./ui/input"

const Navbar = () => {
  const storeUser = useUser()
  const storeBlog = useBlog()

  const HandleInputSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    storeBlog.search = event.target.value
  }

  const HandleKeySearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      storeBlog.getBlogs()
    }
  }

  return (
    <div className="p-3">
      <div className="container mx-auto flex items-center justify-between gap-3">
        <p className="text-lg">Blog</p>
        <Input placeholder="Search" onChange={HandleInputSearch} onKeyDown={HandleKeySearch} className="max-w-3xs" />
        <div className="flex items-center gap-4">
          <Link href="/">
            <p className="hover:cursor-pointer">Home</p>
          </Link>
          { storeUser.dataUser.name && <Link href="/create-article">
            <p className="hover:cursor-pointer">Create Article</p>
          </Link> }
          { !storeUser.dataUser.name && <Link href="/sign-in">
            <p className="hover:cursor-pointer">Sign In</p>
          </Link> }
          { !storeUser.dataUser.name && <Link href="/sign-up">
            <p className="hover:cursor-pointer">Sign Up</p>
          </Link> }
        </div>
      </div>
    </div>
  )
}

export default Navbar