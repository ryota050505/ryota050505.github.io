// 旧 middleware/trailingSlashRedirect.ts 相当
export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.endsWith('/')) {
    return navigateTo(to.path + '/', { redirectCode: 301 })
  }
})
