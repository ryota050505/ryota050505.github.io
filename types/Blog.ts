export type Blog = {
  title: string
  description?: string
  imgsrc?: string
  path: string
  position?: number
  category?: string
  tags?: string[]
  version?: number
  fullscreen?: boolean
  body?: unknown
  createdAt?: string
  updatedAt?: string
}

export type BlogList = Blog[]
