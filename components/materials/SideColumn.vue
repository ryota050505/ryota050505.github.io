<template>
  <v-col
    cols="2"
  >
    <v-sheet
      rounded="lg"
    >
      <v-list
        color="transparent"
      >
        <v-list-item>
          <v-list-item-title>
            <slot name="title" />
          </v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <v-list-item
          v-for="(c, i) in categories"
          :key="i"
          link
          @click="searchByCategory(c)"
        >
          <v-list-item-title> {{ c }} </v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <v-list-item
          link
          @click="clearCategoryQuery()"
        >
          <v-list-item-title> Clear </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-sheet>
  </v-col>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  categories?: string[]
}>(), {
  categories: () => [],
})

const emit = defineEmits<{
  'search-by-category': [category: string]
  'clear-category': []
}>()

const searchByCategory = (category: string) => {
  emit('search-by-category', category)
}

const clearCategoryQuery = () => {
  emit('clear-category')
}
</script>
