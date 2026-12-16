// 旧 mixins/head.ts 相当
export const usePageHead = (title: string, description: string) => {
  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'og:description', content: description },
    ],
  })
}
