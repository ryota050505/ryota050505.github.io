// assets/img 配下の画像を Vite の import.meta.glob で解決する（旧 webpack require の代替）
const images = import.meta.glob<string>('../assets/img/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const resolveImg = (name: string): string => {
  return images[`../assets/img/${name}`] ?? ''
}
