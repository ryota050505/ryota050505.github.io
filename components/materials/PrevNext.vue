<template>
  <v-container
    class="d-flex justify-space-between mb-6"
  >
    <MaterialsTrasitionToolTip
      v-if="prev"
      :to="{ name: 'blog-slug', params: { slug: prev.slug } }"
      :is-icon="true"
      :is-bottom="true"
      :aria-label="'前の記事へ'"
    >
      <template
        #top
      >
        <v-icon
          size="large"
        >
          mdi-arrow-left-bold-circle-outline
        </v-icon>
      </template>
      <template
        #tooltip
      >
        <div class="text-center">前の記事</div>
        <v-divider
          color="white"
        />
        <div class="text-center">{{ prev.title }}</div>
      </template>
    </MaterialsTrasitionToolTip>
    <span v-else>&nbsp;</span>
    <MaterialsTrasitionToolTip
      v-if="next"
      :to="{ name: 'blog-slug', params: { slug: next.slug } }"
      :is-icon="true"
      :is-bottom="true"
      :aria-label="'次の記事へ'"
    >
      <template
        #top
      >
        <v-icon
          size="large"
        >
          mdi-arrow-right-bold-circle-outline
        </v-icon>
      </template>
      <template
        #tooltip
      >
        <div class="text-center">次の記事</div>
        <v-divider
          color="white"
        />
        <div class="text-center">{{ next.title }}</div>
      </template>
    </MaterialsTrasitionToolTip>
    <span v-else>&nbsp;</span>
  </v-container>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  prev?: { title: string, slug: string } | null
  next?: { title: string, slug: string } | null
}>(), {
  prev: null,
  next: null,
})
</script>

<style lang="scss" scoped>
article {
  & a {
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
