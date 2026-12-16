// @nuxt/content v3 の queryCollection を使ったブログ取得（旧 $content API の代替）

export const fetchBlogList = async () => {
  const blogList = await queryCollection('blog')
    .order('position', 'DESC')
    .all()

  return {
    blogList,
  }
}

export const fetchCategoryList = async () => {
  const blogs = await queryCollection('blog')
    .select('category')
    .all()

  const categories = [...new Set(blogs.map(r => r.category).filter(Boolean))]

  return Promise.all(
    categories.map(async (c) => {
      const res = await queryCollection('blog')
        .select('path')
        .where('category', '=', c)
        .all()
      return {
        category: c as string,
        showName: c + '(' + res.length + ')',
      }
    }),
  )
}

export const fetchTagList = async () => {
  const blogs = await queryCollection('blog')
    .select('tags')
    .all()

  const tags = [...new Set(blogs.flatMap(r => r.tags ?? []))]

  return Promise.all(
    tags.map(async (t) => {
      const res = await queryCollection('blog')
        .select('path')
        .where('tags', 'LIKE', `%"${t}"%`)
        .all()
      return {
        tag: t,
        showName: t + ' (' + res.length + ')',
      }
    }),
  )
}
