<template>
  <v-row v-if="blog">
    <v-col
      v-if="!mobile"
      cols="2"
      class="toc-wrapper"
    >
      <div class="p-toc-container">
        <v-list color="transparent" theme="light">
          <v-list-item
            v-for="link in tocLinks"
            :key="link.id"
            link
            @click="scrollToHash(link.id)"
          >
            <v-list-item-title> {{ link.text }} </v-list-item-title>
          </v-list-item>
        </v-list>
      </div>
    </v-col>

    <v-col
      :cols="mobile ? 12 : 8"
    >
      <v-sheet
        rounded="lg"
        theme="light"
      >
        <v-container>
          <article>
            <v-breadcrumbs
              :items="breadcrumbs"
            >
              <template #divider>
                <v-icon>mdi-chevron-right</v-icon>
              </template>
            </v-breadcrumbs>
            <v-img
              :src="resolveImg(blog.imgsrc ? blog.imgsrc : 'nuxtjs_vuetify.png')"
              style="opacity: 0.7;"
              :aspect-ratio="16 / 9"
              height="214px"
              max-height="214px"
            />
            <div>
              <div class="text-right font-weight-light text-caption">
                <div>
                  <PagesBlogsCardCategory>
                    {{ blog.category }}
                  </PagesBlogsCardCategory>
                </div>
                <div>
                  <PagesBlogsCardTag
                    v-for="(tag, tagIndex) in blog.tags"
                    :key="tagIndex"
                  >
                    {{ tag }}
                  </PagesBlogsCardTag>
                </div>
                <div v-if="blog.updatedAt">
                  <v-icon size="small">mdi-update</v-icon>
                  <span>{{ format(new Date(blog.updatedAt), 'yyyy.MM.dd') }}</span>
                </div>
              </div>
              <h1
                class="text-center"
              >
                {{ blog.title }}
              </h1>
            </div>
            <ContentRenderer
              :class="'markdown-body ' + (mobile ? 'mx-1' : 'mx-5')"
              :value="blog"
            />
          </article>
          <MaterialsPrevNext
            :prev="prev"
            :next="next"
          />
        </v-container>
      </v-sheet>
    </v-col>
    <v-col
      v-if="!mobile"
      cols="2"
    />
  </v-row>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import { useDisplay } from 'vuetify'
import { resolveImg } from '~/lib/img'

const route = useRoute()
const { mobile } = useDisplay()

const slug = route.params.slug as string
const path = `/blog/${slug}`

const { data: blog } = await useAsyncData(path, () =>
  queryCollection('blog').path(path).first(),
)

if (!blog.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

const { data: surroundings } = await useAsyncData(`${path}-surround`, () =>
  queryCollectionItemSurroundings('blog', path, {
    fields: ['title', 'path'],
  }).order('position', 'ASC'),
)

const prev = computed(() => {
  const item = surroundings.value?.[0]
  return item ? { title: item.title, slug: item.path.replace('/blog/', '') } : null
})
const next = computed(() => {
  const item = surroundings.value?.[1]
  return item ? { title: item.title, slug: item.path.replace('/blog/', '') } : null
})

const breadcrumbs = computed(() => [
  {
    title: 'blogs',
    disabled: false,
    to: '/blogs/',
  },
  {
    title: blog.value?.title ?? '',
    disabled: true,
    to: blog.value?.path ?? '',
  },
])

const tocLinks = computed(() => (blog.value as any)?.body?.toc?.links ?? [])

usePageHead(blog.value.title, blog.value.description ?? '')

const scrollToHash = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  nextTick(() => {
    setTimeout(() => {
      const hash = route.hash
      if (hash && hash.match(/^#.+$/)) {
        document.querySelector(decodeURI(hash))?.scrollIntoView()
      }
    }, 200)
  })
})
</script>

<style lang="scss">

article {
  & h2 {
    margin: 2em 0 1.2em 0;
    border-bottom: solid 1px rgba(0, 0, 0, 0.15);
    color: #494949;
    font-weight: bolder;
  }
  & h3 {
    padding: 0.5em;
    margin: 2em 0 1.2em 0;
    color: #494949;
    border-left: solid 5px rgb(238, 213, 144);
  }
  & p {
    line-height: 180%;
    @include sp {
      font-size: 0.9em;
    }
  }
  & ul {
    & li {
      @include sp {
        font-size: 0.9em;
      }
    }
  }
}

.v-application div pre code {
  background-color: transparent !important;
}

.remark-code-title {
  background: #d9d7e0;
  border-radius: 0px 0px 4px 4px;
  color: #3a3a3a;
  font-size: 0.75rem;
  letter-spacing: 0.075em;
  line-height: 1;
  padding: 0.25rem 0.5rem;
  position: absolute;
  margin:0 0 0 auto;
}

.v-application {
  & code {
    all: unset;
  }
  & p {
    padding: unset;
    & code {
      padding: 0.1em 0.5em;
      background-color: #e6dedc !important;
      border-radius: 0.3em;
      color: rgb(131, 69, 40) !important;
    }
  }
}

blockquote {
  position: relative;
  padding: 30px 15px 8px 15px;
  margin: 0 0 30px 0;
  box-sizing: border-box;
  background: #efefef;
  color: rgb(134, 133, 133);
  border-left: 4px solid #9dd4ff;

  &:before {
    display: inline-block;
    position: absolute;
    top: 5px;
    left: 3px;
    content: "“";
    font-family: sans-serif;
    color: #cfcfcf;
    font-size: 90px;
    line-height: 1;
  }

  & p {
    padding: 0;
    margin: 10px 0;
    line-height: 1.7;

    &code {
      color: rgb(212, 150, 122) !important;
    }
  }

  & cite {
    display: block;
    text-align: right;
    color: #888888;
    font-size: 0.9em;
  }
}

.p-toc-container {
  width: 25%;
  max-width: 100px;
  min-width: 250px;
  height: 100%;
  max-height: 100vh;
  overflow: scroll;
  font-size: .9rem;
  position: sticky;
  top: 60px;
}

.toc-wrapper {
  position: sticky;
  top: 60px;
  overflow: auto;
  height: 100%;
  width: 100%;
}
</style>