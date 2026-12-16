<template>
  <v-row>
    <v-col
      v-if="!mobile"
      cols="2"
    />

    <v-col>
      <v-sheet rounded="lg" theme="light">
        <v-container>
          <v-list>
            <v-list-item density="compact">
              <v-select
                v-model="categorySearchList"
                label="Category"
                :items="categoryList"
                item-title="showName"
                item-value="category"
                multiple
                chips
                hide-details
                prepend-icon="mdi-folder"
                clearable
                closable-chips
              />
            </v-list-item>
            <v-list-item density="compact">
              <v-select
                v-model="tagSearchList"
                label="Tag"
                :items="tagList"
                item-title="showName"
                item-value="tag"
                multiple
                chips
                hide-details
                prepend-icon="mdi-tag"
                clearable
                closable-chips
              />
            </v-list-item>
            <v-divider />
            <template v-for="(blog, blogIndex) in showBlogList" :key="blog.path">
              <v-list-item
                :to="blog.path + '/'"
                lines="two"
              >
                <template #prepend>
                  <v-img
                    :src="resolveImg(blog.imgsrc ?? '')"
                    :width="mobile ? '25px' : '100px'"
                    :height="mobile ? '25px' : '100px'"
                    :alt="blog.imgsrc"
                  />
                </template>
                <v-list-item-title
                  style="overflow-wrap: break-word;"
                  v-text="blog.title"
                />
                <v-list-item-subtitle>
                  <PagesBlogsCardCategory>
                    {{ blog.category }}
                  </PagesBlogsCardCategory>
                  <PagesBlogsCardTag
                    v-for="(tag, tagIndex) in blog.tags"
                    :key="tagIndex"
                  >
                    {{ tag }}
                  </PagesBlogsCardTag>
                </v-list-item-subtitle>
              </v-list-item>

              <v-divider
                v-if="blogIndex != showBlogList.length - 1"
              />
            </template>
            <v-list-item
              v-if="showBlogList.length === 0 && !isLoading"
            >
              <PagesBlogsNotExist />
            </v-list-item>
            <v-list-item
              v-if="showBlogList.length === 0 && isLoading"
              class="text-center"
            >
              <MaterialsCircleLoader />
            </v-list-item>
          </v-list>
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
import { useDisplay } from 'vuetify'
import {
  fetchBlogList, fetchCategoryList, fetchTagList,
} from '~/lib/blogsApi'
import { resolveImg } from '~/lib/img'
import type { Blog } from '~/types/Blog'

usePageHead('Blogs', 'メモ書きのようなブログのようなものをちまちま載せていくページです。')

const { mobile } = useDisplay()

const blogList = ref<Blog[]>([])
const tagList = ref<{ tag: string, showName: string }[]>([])
const categoryList = ref<{ category: string, showName: string }[]>([])
const tagSearchList = ref<string[]>([])
const categorySearchList = ref<string[]>([])
const isLoading = ref(true)

onMounted(() => {
  fetchBlogList()
    .then((res) => {
      blogList.value = res.blogList as Blog[]
      isLoading.value = false
    })

  fetchCategoryList()
    .then((res) => {
      categoryList.value = res
    })

  fetchTagList()
    .then((res) => {
      tagList.value = res
    })
})

const showBlogList = computed(() => {
  let result = blogList.value
  if (categorySearchList.value.length !== 0) {
    result = result
      .filter(
        (blog: Blog) => blog.category && categorySearchList.value.includes(blog.category),
      )
  }
  if (tagSearchList.value.length !== 0) {
    result = result
      .filter(
        (blog: Blog) => blog.tags
          ?.some(
            tag => tagSearchList.value.includes(tag),
          ),
      )
  }
  return result
})
</script>
