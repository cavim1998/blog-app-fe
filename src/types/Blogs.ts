export interface BlogTypes {
  search: string
  pageSize: number
  list: ListBlogsTypes[]
  errorApi: string
  isLoading: boolean
  getBlogs: () => void
  postArticle: (data: ParamsArticle) => void
}

export interface ListBlogsTypes {
  thumbnail: string
  created: number
  author: string
  description: string
  category: string
  title: string
  ownerId: string
  updated: number
  objectId: string
  content: string
}

export interface ParamsArticle {
  title: string
  category: string
  content: string
  description: string
  thumbnail: string
  author: string
}

export type BackendlessError = {
  code: number
  message: string
}

export type BackendlessObject = {
  objectId: string
  created?: number
  updated?: number
  [key: string]: any
}