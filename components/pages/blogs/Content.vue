<template>
  <v-lazy
    :options="{
      threshold: 1.0,
    }"
    transition="fade-transition"
    min-height="100%"
  >
    <v-hover
      v-slot="{ isHovering }"
    >
      <v-card
        hover
        class="rounded-card d-flex flex-column"
        color="white"
        height="100%"
        width="100%"
        :ripple="{ center: true }"
        :to="blog.path"
      >
        <v-responsive
          :aspect-ratio="1"
        >
          <PagesBlogsCardImg
            :img-src="blog.imgsrc || 'nuxtjs_vuetify.png'"
          />
          <v-divider />
          <PagesBlogsCardTitle>
            {{ blog.title }}
          </PagesBlogsCardTitle>
          <PagesBlogsCardCategory>
            {{ blog.category }}
          </PagesBlogsCardCategory>
          <PagesBlogsCardTag
            v-for="(tag, i) in blog.tags"
            :key="i"
          >
            {{ tag }}
          </PagesBlogsCardTag>
          <MaterialsOverRayTransition
            :hover="!!isHovering"
          >
            {{ blog.description }}
          </MaterialsOverRayTransition>
        </v-responsive>
      </v-card>
    </v-hover>
  </v-lazy>
</template>

<script setup lang="ts">
import type { Blog } from '~/types/Blog'

defineProps<{
  blog: Blog
}>()
</script>
