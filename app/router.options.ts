import type { RouterOptions } from '@nuxt/schema'

// 旧 app/router.scrollBehavior.js 相当（常にトップへ）
export default <RouterOptions>{
  scrollBehavior() {
    return { top: 0 }
  },
}
