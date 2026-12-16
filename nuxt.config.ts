import { readdirSync } from 'node:fs'
import { join } from 'node:path'

// content/blog 配下の記事ルートを列挙する（旧 generate.routes 相当）
const blogRoutes = readdirSync(join(process.cwd(), 'content/blog'))
  .filter(file => file.endsWith('.md'))
  .map(file => `/blog/${file.replace(/\.md$/, '')}/`)

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',

  // 旧構造（ルート直下に pages/ 等）を維持する。
  // app/ への移動は将来の任意の整理とし、今回は移行範囲を絞る。
  srcDir: '.',
  dir: {
    app: 'app',
    // 旧 static/ をそのまま public ディレクトリとして使う（バイナリ移動を避けるため）
    public: 'static',
  },

  ssr: false,

  app: {
    head: {
      titleTemplate: '%s',
      title: 'ORDEV',
      htmlAttrs: {
        lang: 'ja',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '備忘録的に何かを書いていくサイトにしようと思っています。今までの開発経験や、それに付随して培ったスキル等を載せていたり、知識としていつでも見直せるようにブログとして色々書いていきます。',
        },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: 'ORDEV' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.ordev.link/' },
        { property: 'og:title', content: 'ORDEV' },
        {
          name: 'og:description',
          content: '備忘録的に何かを書いていくサイトにしようと思っています。今までの開発経験や、それに付随して培ったスキル等を載せていたり、知識としていつでも見直せるようにブログとして色々書いていきます。',
        },
        { property: 'og:image', content: 'https://www.ordev.link/takoyaki.png' },
        { name: 'apple-mobile-web-app-title', content: 'ORDEV' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icon-32x32.png' },
        { rel: 'manifest', href: '/manifest.json' },
      ],
    },
  },

  components: {
    dirs: [
      {
        path: '~/components',
        pathPrefix: true,
        ignore: ['materials/**'],
      },
      {
        // Markdown (MDC) 内の <materials-tabs> から使えるよう global 登録する
        path: '~/components/materials',
        prefix: 'Materials',
        global: true,
      },
    ],
  },

  css: [
    '~/assets/css/markdown.css',
    '@mdi/font/css/materialdesignicons.css',
    'katex/dist/katex.min.css',
  ],

  modules: [
    '@nuxt/content',
    'vuetify-nuxt-module',
    'nuxt-gtag',
    '@nuxtjs/sitemap',
  ],

  site: {
    url: 'https://www.ordev.link',
  },

  gtag: {
    id: process.env.GOOGLE_ANALYTICS_ID,
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
        },
        remarkPlugins: {
          'remark-math': {},
          'remark-emoji': {},
        },
        rehypePlugins: {
          'rehype-katex': {},
        },
      },
    },
  },

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark',
        themes: {
          dark: {
            colors: {
              primary: '#1976D2',
              accent: '#424242',
              secondary: '#FF8F00',
              info: '#26A69A',
              warning: '#FFC107',
              error: '#DD2C00',
              success: '#00E676',
              base: '#3F51B5',
            },
          },
          light: {
            colors: {
              base: '#C5CAE9',
            },
          },
        },
      },
      icons: {
        defaultSet: 'mdi',
      },
    },
  },

  runtimeConfig: {
    public: {
      QIITA_ENDPOINT_URL: process.env.QIITA_ENDPOINT_URL,
      QIITA_API_KEY: process.env.QIITA_API_KEY,
      WEATHER_ENDPOINT_URL: process.env.WEATHER_ENDPOINT_URL,
      WEATHER_API_KEY: process.env.WEATHER_API_KEY,
    },
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      // ssr: false のためブログ記事ルートは明示する（旧 generate.routes 相当）
      routes: [
        '/',
        '/blogs/',
        '/news/',
        ...blogRoutes,
      ],
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/variables.scss" as *;',
        },
      },
    },
  },
})
